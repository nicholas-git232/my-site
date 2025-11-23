import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";

interface NewBookCardProps {
  onClick?: () => void;
}

export function NewBookCard({ onClick }: NewBookCardProps) {
  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer border-dashed border-2 flex items-center justify-center aspect-[3/4] bg-transparent"
      onClick={onClick}
      data-testid="button-new-book"
    >
      <div className="text-center space-y-3 p-6">
        <div className="flex justify-center">
          <div className="p-4 rounded-full bg-primary/10">
            <Plus className="h-8 w-8 text-primary" />
          </div>
        </div>
        <div className="font-semibold text-muted-foreground">Create New Book</div>
      </div>
    </Card>
  );
}
