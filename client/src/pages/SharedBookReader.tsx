import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Book, Page, Share } from "@shared/schema";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";

export default function SharedBookReader() {
  const params = useParams();
  const token = params.token as string;
  const [currentPageIndex, setCurrentPageIndex] = useState(0);

  const { data: share, isLoading: shareLoading } = useQuery<Share>({
    queryKey: ["/api/share", token],
    enabled: !!token,
  });

  const { data: book, isLoading: bookLoading } = useQuery<Book>({
    queryKey: ["/api/books", share?.bookId],
    enabled: !!share?.bookId,
  });

  const { data: pages = [], isLoading: pagesLoading } = useQuery<Page[]>({
    queryKey: ["/api/books", share?.bookId, "pages"],
    enabled: !!share?.bookId,
  });

  const currentPage = pages[currentPageIndex];

  if (shareLoading || bookLoading || pagesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-secondary-foreground">Loading book...</p>
      </div>
    );
  }

  if (!share || !book) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-destructive">Book not found or link expired.</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <Navbar showCreateButton={false} />

      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-3xl mx-auto space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">{book.coverTitle}</h1>
              <p className="text-secondary-foreground text-lg">{book.coverSubtitle}</p>
              {book.coverAuthor && <p className="text-secondary-foreground">by {book.coverAuthor}</p>}
            </div>

            <div className="border-t pt-6">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed whitespace-pre-wrap font-serif">
                  {currentPage?.content || ""}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t p-4 flex items-center justify-between bg-background">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPageIndex(Math.max(0, currentPageIndex - 1))}
            disabled={currentPageIndex === 0}
            data-testid="button-prev-page"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <span className="text-sm text-secondary-foreground" data-testid="text-page-number">
            Page {currentPageIndex + 1} of {pages.length}
          </span>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPageIndex(Math.min(pages.length - 1, currentPageIndex + 1))}
            disabled={currentPageIndex === pages.length - 1}
            data-testid="button-next-page"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
