import { Button } from "@/components/ui/button";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Heading3,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface FormattingToolbarProps {
  onFormat: (format: string) => void;
}

export function FormattingToolbar({ onFormat }: FormattingToolbarProps) {
  return (
    <div className="flex items-center gap-1 p-2 rounded-lg border bg-card">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onFormat("bold")}
        data-testid="button-format-bold"
      >
        <Bold className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onFormat("italic")}
        data-testid="button-format-italic"
      >
        <Italic className="h-4 w-4" />
      </Button>

      <Separator orientation="vertical" className="h-6 mx-1" />

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onFormat("h1")}
        data-testid="button-format-h1"
      >
        <Heading1 className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onFormat("h2")}
        data-testid="button-format-h2"
      >
        <Heading2 className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onFormat("h3")}
        data-testid="button-format-h3"
      >
        <Heading3 className="h-4 w-4" />
      </Button>

      <Separator orientation="vertical" className="h-6 mx-1" />

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onFormat("bullet")}
        data-testid="button-format-bullet"
      >
        <List className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onFormat("numbered")}
        data-testid="button-format-numbered"
      >
        <ListOrdered className="h-4 w-4" />
      </Button>
    </div>
  );
}
