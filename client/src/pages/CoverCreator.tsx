import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Save } from "lucide-react";
import { useLocation, useParams } from "wouter";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Book } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

const colorPresets = [
  "hsl(262, 83%, 58%)",
  "hsl(200, 70%, 45%)",
  "hsl(340, 75%, 48%)",
  "hsl(30, 80%, 50%)",
  "hsl(160, 60%, 45%)",
  "hsl(0, 84%, 60%)",
  "hsl(210, 20%, 30%)",
  "hsl(280, 65%, 55%)",
];

export default function CoverCreator() {
  const params = useParams();
  const bookId = params.id as string;
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [author, setAuthor] = useState("");
  const [bgColor, setBgColor] = useState(colorPresets[0]);

  const { data: book, isLoading } = useQuery<Book>({
    queryKey: ["/api/books", bookId],
    enabled: !!bookId,
  });

  useEffect(() => {
    if (book) {
      setTitle(book.coverTitle);
      setSubtitle(book.coverSubtitle || "");
      setAuthor(book.coverAuthor || "");
      setBgColor(book.coverColor);
    }
  }, [book]);

  const updateCoverMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("PATCH", `/api/books/${bookId}`, {
        title: book?.title || title,
        coverTitle: title,
        coverSubtitle: subtitle,
        coverAuthor: author,
        coverColor: bgColor,
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/books", bookId] });
      queryClient.invalidateQueries({ queryKey: ["/api/books"] });
      toast({
        title: "Cover saved",
        description: "Your book cover has been updated.",
      });
      setLocation(`/editor/${bookId}`);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save cover. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    updateCoverMutation.mutate();
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="text-xl font-semibold">Loading cover...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="border-b px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation(`/editor/${bookId}`)}
            data-testid="button-exit-cover"
          >
            <X className="h-5 w-5" />
          </Button>
          <h1 className="font-semibold text-lg">Cover Designer</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setLocation(`/editor/${bookId}`)}
            data-testid="button-cancel-cover"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={updateCoverMutation.isPending}
            data-testid="button-save-cover"
          >
            <Save className="h-4 w-4 mr-2" />
            {updateCoverMutation.isPending ? "Saving..." : "Save Cover"}
          </Button>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <main className="flex-1 flex items-center justify-center p-12 overflow-y-auto">
          <Card className="w-full max-w-md aspect-[2/3] flex items-center justify-center p-12 relative overflow-hidden">
            <div
              className="absolute inset-0"
              style={{ backgroundColor: bgColor }}
            />
            <div className="relative z-10 text-center space-y-6 text-white">
              <h2 className="text-4xl font-bold break-words">{title}</h2>
              {subtitle && (
                <p className="text-xl opacity-90 break-words">{subtitle}</p>
              )}
              <div className="pt-12">
                <p className="text-lg opacity-80">{author}</p>
              </div>
            </div>
          </Card>
        </main>

        <aside className="w-96 border-l bg-card">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold mb-4">Background Color</h3>
                <div className="grid grid-cols-4 gap-3">
                  {colorPresets.map((color, index) => (
                    <button
                      key={index}
                      className={`w-full aspect-square rounded-md border-2 hover-elevate active-elevate-2 ${
                        bgColor === color
                          ? "border-primary ring-2 ring-primary/50"
                          : "border-transparent"
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setBgColor(color)}
                      data-testid={`button-color-${index}`}
                    />
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-2"
                    data-testid="input-cover-title"
                  />
                </div>

                <div>
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Input
                    id="subtitle"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    className="mt-2"
                    data-testid="input-cover-subtitle"
                  />
                </div>

                <div>
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="mt-2"
                    data-testid="input-cover-author"
                  />
                </div>
              </div>
            </div>
          </ScrollArea>
        </aside>
      </div>
    </div>
  );
}
