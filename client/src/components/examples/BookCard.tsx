import { BookCard } from "../BookCard";

export default function BookCardExample() {
  return (
    <div className="w-64">
      <BookCard
        id="1"
        title="My Amazing Story"
        coverColor="hsl(262, 83%, 58%)"
        coverTitle="My Amazing Story"
        pageCount={42}
        lastEdited="2 days ago"
        onClick={() => console.log("Book clicked")}
      />
    </div>
  );
}
