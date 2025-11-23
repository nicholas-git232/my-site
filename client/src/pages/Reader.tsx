import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLocation, useParams } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useQuery } from "@tanstack/react-query";
import type { Book, Page } from "@shared/schema";

export default function Reader() {
  const params = useParams();
  const bookId = params.id as string;
  const [, setLocation] = useLocation();
  const [currentPage, setCurrentPage] = useState(0);
  const [showCover, setShowCover] = useState(true);

  const { data: book, isLoading: bookLoading } = useQuery<Book>({
    queryKey: ["/api/books", bookId],
    enabled: !!bookId,
  });

  const { data: pages = [], isLoading: pagesLoading } = useQuery<Page[]>({
    queryKey: ["/api/books", bookId, "pages"],
    enabled: !!bookId,
  });

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (bookLoading || pagesLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="text-xl font-semibold">Loading book...</div>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="text-xl font-semibold">Book not found</div>
          <Button onClick={() => setLocation("/")}>Return to Library</Button>
        </div>
      </div>
    );
  }

  if (showCover) {
    return (
      <div className="h-screen flex flex-col bg-background">
        <header className="p-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            data-testid="button-exit-reader"
          >
            <X className="h-5 w-5" />
          </Button>
          <ThemeToggle />
        </header>
        <div className="flex-1 flex items-center justify-center p-8">
          <div
            className="w-full max-w-md aspect-[2/3] rounded-lg flex items-center justify-center cursor-pointer hover-elevate active-elevate-2 overflow-hidden"
            style={{ backgroundColor: book.coverColor }}
            onClick={() => setShowCover(false)}
            data-testid="button-start-reading"
          >
            <div className="text-center space-y-6 text-white p-12">
              <h1 className="text-5xl font-bold break-words">
                {book.coverTitle}
              </h1>
              {book.coverSubtitle && (
                <p className="text-2xl opacity-90 break-words">
                  {book.coverSubtitle}
                </p>
              )}
              {book.coverAuthor && (
                <div className="pt-8">
                  <p className="text-xl opacity-80">{book.coverAuthor}</p>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="p-4 text-center text-muted-foreground">
          Click to start reading
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="p-4 flex items-center justify-between border-b">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLocation("/")}
          data-testid="button-exit-reader-page"
        >
          <X className="h-5 w-5" />
        </Button>
        <span className="text-sm text-muted-foreground" data-testid="text-reader-progress">
          {currentPage + 1} / {pages.length}
        </span>
        <ThemeToggle />
      </header>

      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
        <div className="max-w-2xl w-full">
          <p className="text-lg leading-relaxed font-serif" data-testid="text-page-content">
            {pages[currentPage]?.content || "This page is empty."}
          </p>
        </div>
      </div>

      <div className="p-6 flex items-center justify-between border-t">
        <Button
          variant="ghost"
          size="lg"
          disabled={currentPage === 0}
          onClick={handlePrev}
          data-testid="button-reader-prev"
        >
          <ChevronLeft className="h-5 w-5 mr-2" />
          Previous
        </Button>
        <Button
          variant="ghost"
          size="lg"
          disabled={currentPage === pages.length - 1}
          onClick={handleNext}
          data-testid="button-reader-next"
        >
          Next
          <ChevronRight className="h-5 w-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}
