import { useState } from "react";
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
import { useLocation } from "wouter";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ThemeToggle } from "@/components/ThemeToggle";

//todo: remove mock functionality
interface Page {
  id: string;
  content: string;
}

export default function BookEditor() {
  const [, setLocation] = useLocation();
  const [bookTitle, setBookTitle] = useState("Untitled Book"); //todo: remove mock functionality
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [pages, setPages] = useState<Page[]>([
    //todo: remove mock functionality
    { id: "1", content: "Start writing your story here..." },
    { id: "2", content: "Continue your tale on this page..." },
    { id: "3", content: "And the adventure goes on..." },
  ]);
  const [showToolbar, setShowToolbar] = useState(false);

  const currentPage = pages[currentPageIndex];

  const handleAddPage = () => {
    const newPage: Page = {
      id: Date.now().toString(),
      content: "",
    };
    setPages([...pages, newPage]);
    setCurrentPageIndex(pages.length);
  };

  const handleDeletePage = (index: number) => {
    if (pages.length === 1) return;
    const newPages = pages.filter((_, i) => i !== index);
    setPages(newPages);
    if (currentPageIndex >= newPages.length) {
      setCurrentPageIndex(newPages.length - 1);
    }
  };

  const handlePageContentChange = (content: string) => {
    const newPages = [...pages];
    newPages[currentPageIndex].content = content;
    setPages(newPages);
  };

  const handleFormat = (format: string) => {
    console.log("Format applied:", format);
  };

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
              onClick={() => setLocation("/cover")}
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
                value={currentPage?.content || ""}
                onChange={(e) => handlePageContentChange(e.target.value)}
                onFocus={() => setShowToolbar(true)}
                onBlur={() => setTimeout(() => setShowToolbar(false), 200)}
                className="w-full min-h-[500px] text-lg leading-relaxed bg-transparent border-0 focus:outline-none resize-none"
                placeholder="Start writing..."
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
