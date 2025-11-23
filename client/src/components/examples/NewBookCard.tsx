import { NewBookCard } from "../NewBookCard";

export default function NewBookCardExample() {
  return (
    <div className="w-64">
      <NewBookCard onClick={() => console.log("Create new book")} />
    </div>
  );
}
