import { PageThumbnail } from "../PageThumbnail";

export default function PageThumbnailExample() {
  return (
    <div className="w-64 space-y-2">
      <PageThumbnail
        pageNumber={1}
        isActive={true}
        preview="Once upon a time, in a land far away..."
        onClick={() => console.log("Page clicked")}
        onDelete={() => console.log("Delete page")}
      />
      <PageThumbnail
        pageNumber={2}
        isActive={false}
        preview="The adventure continued through dark forests..."
        onClick={() => console.log("Page clicked")}
        onDelete={() => console.log("Delete page")}
      />
    </div>
  );
}
