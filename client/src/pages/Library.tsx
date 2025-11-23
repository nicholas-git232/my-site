import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { BookCard } from "@/components/BookCard";
import { NewBookCard } from "@/components/NewBookCard";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Book } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Library() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: books = [], isLoading } = useQuery<Book[]>({
    queryKey: ["/api/books"],
  });

  const createBookMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Untitled Book",
          coverColor: "hsl(262, 83%, 58%)",
          coverTitle: "Untitled Book",
          coverSubtitle: "",
          coverAuthor: "",
        }),
      });
    },
    onSuccess: (newBook: Book) => {
      queryClient.invalidateQueries({ queryKey: ["/api/books"] });
      toast({
        title: "Book created",
        description: "Your new book has been created.",
      });
      setLocation(`/editor/${newBook.id}`);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create book. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCreateNew = () => {
    createBookMutation.mutate();
  };

  const handleBookClick = (id: string) => {
    setLocation(`/editor/${id}`);
  };

  const getLastEdited = (book: Book) => {
    return "Recently";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCreateNew={handleCreateNew} />
      <Hero onCreateBook={handleCreateNew} />
      <Features />

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold mb-8">My Books</h2>
          {isLoading ? (
            <div className="text-center py-12 text-muted-foreground">
              Loading your books...
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <NewBookCard onClick={handleCreateNew} />
              {books.map((book) => (
                <BookCard
                  key={book.id}
                  id={book.id}
                  title={book.title}
                  coverColor={book.coverColor}
                  coverTitle={book.coverTitle}
                  pageCount={0}
                  lastEdited={getLastEdited(book)}
                  onClick={() => handleBookClick(book.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
