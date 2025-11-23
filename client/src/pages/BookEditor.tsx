import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageThumbnail } from "@/components/PageThumbnail";
import { FormattingToolbar } from "@/components/FormattingToolbar";
import {
  X,
  Save,
  ChevronLeft,
  ChevronRight,
  Plus,
  Palette,
} from "lucide-react";
import { useLocation, useParams } from "wouter";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Book, Page } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function BookEditor() {
  const params = useParams();
  const bookId = params.id as string;
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [bookTitle, setBookTitle] = useState("");
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [showToolbar, setShowToolbar] = useState(false);
  const [localPageContent, setLocalPageContent] = useState("");
  const updateTimeoutRef = useRef<NodeJS.Timeout>();

  const { data: book, isLoading: bookLoading } = useQuery<Book>({
    queryKey: ["/api/books", bookId],
    enabled: !!bookId && bookId !== "new",
  });

  const { data: pages = [], isLoading: pagesLoading } = useQuery<Page[]>({
    queryKey: ["/api/books", bookId, "pages"],
    enabled: !!bookId && bookId !== "new",
  });

  useEffect(() => {
    if (book) {
      setBookTitle(book.title);
    }
  }, [book]);

  const updateBookMutation = useMutation({
    mutationFn: async (data: { title: string }) => {
      const res = await apiRequest("PATCH", `/api/books/${bookId}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/books", bookId] });
      queryClient.invalidateQueries({ queryKey: ["/api/books"] });
    },
  });

  const updatePageMutation = useMutation({
    mutationFn: async ({ pageId, content }: { pageId: string; content: string }) => {
      const res = await apiRequest("PATCH", `/api/pages/${pageId}`, { content });
      return res.json();
    },
  });

  const createPageMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/pages", {
        bookId,
        pageNumber: pages.length + 1,
        content: "",
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/books", bookId, "pages"] });
      toast({
        title: "Page added",
        description: "A new page has been added to your book.",
      });
    },
  });

  const deletePageMutation = useMutation({
    mutationFn: async (pageId: string) => {
      await apiRequest("DELETE", `/api/pages/${pageId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/books", bookId, "pages"] });
      toast({
        title: "Page deleted",
        description: "The page has been removed from your book.",
      });
    },
  });

  const currentPage = pages[currentPageIndex];

  useEffect(() => {
    if (currentPage) {
      setLocalPageContent(currentPage.content);
    }
  }, [currentPage]);

  const handleAddPage = () => {
    createPageMutation.mutate();
  };

  const handleDeletePage = (index: number) => {
    if (pages.length === 1) {
      toast({
        title: "Cannot delete",
        description: "Your book must have at least one page.",
        variant: "destructive",
      });
      return;
    }
    const pageToDelete = pages[index];
    deletePageMutation.mutate(pageToDelete.id);
    if (currentPageIndex >= pages.length - 1) {
      setCurrentPageIndex(Math.max(0, pages.length - 2));
    }
  };

  const debouncedUpdate = useCallback((pageId: string, content: string) => {
    if (updateTimeoutRef.current) {
      clearTimeout(updateTimeoutRef.current);
    }
    updateTimeoutRef.current = setTimeout(() => {
      updatePageMutation.mutate({ pageId, content });
    }, 500);
  }, [updatePageMutation]);

  const handlePageContentChange = (content: string) => {
    setLocalPageContent(content);
    if (currentPage) {
      debouncedUpdate(currentPage.id, content);
    }
  };

  const handleTitleBlur = () => {
    if (bookTitle !== book?.title) {
      updateBookMutation.mutate({ title: bookTitle });
    }
  };

  const handleFormat = (format: string) => {
    console.log("Format applied:", format);
  };

  if (bookLoading || pagesLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="text-xl font-semibold">Loading your book...</div>
          <div className="text-muted-foreground">Please wait</div>
        </div>
      </div>
    );
  }

  if (!book && bookId !== "new") {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="text-xl font-semibold">Book not found</div>
          <Button onClick={() => setLocation("/")}>Return to Library</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="border-b px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            data-testid="button-exit-editor"
          >
            <X className="h-5 w-5" />
          </Button>
          <Input
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
            onBlur={handleTitleBlur}
            className="max-w-md border-0 focus-visible:ring-0 font-semibold text-lg px-2"
            data-testid="input-book-title"
          />
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            Auto-saved
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium whitespace-nowrap" data-testid="text-page-counter">
            Page {currentPageIndex + 1} of {pages.length}
          </span>
          <Button variant="outline" size="sm" data-testid="button-save">
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 border-r flex flex-col bg-card">
          <div className="p-4 border-b space-y-3">
            <h3 className="font-semibold">Pages</h3>
            <Button
              variant="outline"
              className="w-full"
              onClick={handleAddPage}
              data-testid="button-add-page"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Page
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setLocation(`/cover/${bookId}`)}
              data-testid="button-edit-cover"
            >
              <Palette className="h-4 w-4 mr-2" />
              Edit Cover
            </Button>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-2">
              {pages.map((page, index) => (
                <PageThumbnail
                  key={page.id}
                  pageNumber={index + 1}
                  isActive={index === currentPageIndex}
                  preview={page.content}
                  onClick={() => setCurrentPageIndex(index)}
                  onDelete={() => handleDeletePage(index)}
                />
              ))}
            </div>
          </ScrollArea>
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto px-8 py-12">
            <div className="max-w-3xl mx-auto">
              <div className="mb-6">
                {showToolbar && (
                  <FormattingToolbar onFormat={handleFormat} />
                )}
              </div>
              <textarea
                value={localPageContent}
                onChange={(e) => handlePageContentChange(e.target.value)}
                onFocus={() => setShowToolbar(true)}
                onBlur={() => setTimeout(() => setShowToolbar(false), 200)}
                className="w-full min-h-[500px] text-lg leading-relaxed bg-transparent border-0 focus:outline-none resize-none font-serif"
                placeholder="Start writing your story..."
                data-testid="textarea-page-content"
              />
            </div>
          </div>

          <div className="border-t p-4 flex items-center justify-between">
            <Button
              variant="outline"
              disabled={currentPageIndex === 0}
              onClick={() => setCurrentPageIndex(currentPageIndex - 1)}
              data-testid="button-prev-page"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            <Button
              variant="outline"
              disabled={currentPageIndex === pages.length - 1}
              onClick={() => setCurrentPageIndex(currentPageIndex + 1)}
              data-testid="button-next-page"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
