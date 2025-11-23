import { Card } from "@/components/ui/card";
import { BookOpen, Calendar } from "lucide-react";

interface BookCardProps {
  id: string;
  title: string;
  coverColor: string;
  coverTitle: string;
  pageCount: number;
  lastEdited: string;
  onClick?: () => void;
}

export function BookCard({
  title,
  coverColor,
  coverTitle,
  pageCount,
  lastEdited,
  onClick,
}: BookCardProps) {
  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer group"
      onClick={onClick}
      data-testid={`card-book-${title.toLowerCase().replace(/\s/g, '-')}`}
    >
      <div className="aspect-[3/4] relative" style={{ backgroundColor: coverColor }}>
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <h3 className="text-2xl font-bold text-white text-center break-words">
            {coverTitle}
          </h3>
        </div>
      </div>
      <div className="p-4 space-y-2">
        <h4 className="font-semibold text-base line-clamp-1" data-testid={`text-book-title`}>
          {title}
        </h4>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            <span>{pageCount} pages</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{lastEdited}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
