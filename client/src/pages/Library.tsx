import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { BookCard } from "@/components/BookCard";
import { NewBookCard } from "@/components/NewBookCard";
import { useLocation } from "wouter";

//todo: remove mock functionality
const mockBooks = [
  {
    id: "1",
    title: "The Adventure Begins",
    coverColor: "hsl(262, 83%, 58%)",
    coverTitle: "The Adventure Begins",
    pageCount: 24,
    lastEdited: "2 days ago",
  },
  {
    id: "2",
    title: "Recipes from Home",
    coverColor: "hsl(30, 80%, 50%)",
    coverTitle: "Recipes from Home",
    pageCount: 45,
    lastEdited: "1 week ago",
  },
  {
    id: "3",
    title: "Travel Memories",
    coverColor: "hsl(200, 70%, 45%)",
    coverTitle: "Travel Memories",
    pageCount: 67,
    lastEdited: "3 days ago",
  },
  {
    id: "4",
    title: "Poetry Collection",
    coverColor: "hsl(340, 75%, 48%)",
    coverTitle: "Poetry Collection",
    pageCount: 32,
    lastEdited: "5 days ago",
  },
];

export default function Library() {
  const [, setLocation] = useLocation();
  const [books] = useState(mockBooks); //todo: remove mock functionality

  const handleCreateNew = () => {
    console.log("Creating new book");
    setLocation("/editor/new");
  };

  const handleBookClick = (id: string) => {
    console.log("Opening book:", id);
    setLocation(`/editor/${id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCreateNew={handleCreateNew} />
      <Hero onCreateBook={handleCreateNew} />
      <Features />

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold mb-8">My Books</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <NewBookCard onClick={handleCreateNew} />
            {books.map((book) => (
              <BookCard
                key={book.id}
                {...book}
                onClick={() => handleBookClick(book.id)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
