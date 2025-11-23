import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";

//todo: remove mock functionality
const mockBook = {
  title: "The Adventure Begins",
  coverColor: "hsl(262, 83%, 58%)",
  coverTitle: "The Adventure Begins",
  pages: [
    "Once upon a time, in a land far away, there lived a young adventurer who dreamed of exploring the world beyond the mountains. Every day, they would sit by the window and imagine what wonders awaited in distant lands.",
    "One morning, the adventurer decided it was time to set off on the journey. With a small bag of provisions and a heart full of courage, they stepped out into the unknown. The path ahead was uncertain, but the excitement was undeniable.",
    "As the sun began to set, the adventurer found themselves deep in an ancient forest. The trees whispered secrets of old, and the air was filled with magic. It was here that the real adventure would begin.",
  ],
};

export default function Reader() {
  const [, setLocation] = useLocation();
  const [currentPage, setCurrentPage] = useState(0);
  const [showCover, setShowCover] = useState(true);

  const handleNext = () => {
    if (currentPage < mockBook.pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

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
            className="w-full max-w-md aspect-[2/3] rounded-lg flex items-center justify-center cursor-pointer hover-elevate active-elevate-2"
            style={{ backgroundColor: mockBook.coverColor }}
            onClick={() => setShowCover(false)}
            data-testid="button-start-reading"
          >
            <h1 className="text-5xl font-bold text-white text-center px-8">
              {mockBook.coverTitle}
            </h1>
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
          {currentPage + 1} / {mockBook.pages.length}
        </span>
        <ThemeToggle />
      </header>

      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
        <div className="max-w-2xl w-full">
          <p className="text-lg leading-relaxed" data-testid="text-page-content">
            {mockBook.pages[currentPage]}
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
          disabled={currentPage === mockBook.pages.length - 1}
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
