import { Card } from "@/components/ui/card";
import { GripVertical, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PageThumbnailProps {
  pageNumber: number;
  isActive: boolean;
  preview: string;
  onClick: () => void;
  onDelete: () => void;
}

export function PageThumbnail({
  pageNumber,
  isActive,
  preview,
  onClick,
  onDelete,
}: PageThumbnailProps) {
  return (
    <Card
      className={`p-3 cursor-pointer hover-elevate active-elevate-2 group ${
        isActive ? "ring-2 ring-primary" : ""
      }`}
      onClick={onClick}
      data-testid={`card-page-${pageNumber}`}
    >
      <div className="flex items-start gap-2">
        <GripVertical className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-1" />
        <div className="flex-1 min-w-0 space-y-2">
          <div className="text-sm font-medium">Page {pageNumber}</div>
          <div className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {preview || "Empty page"}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="opacity-0 group-hover:opacity-100 flex-shrink-0 h-8 w-8"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          data-testid={`button-delete-page-${pageNumber}`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
