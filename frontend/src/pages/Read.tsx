import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { books } from "./Home";

export default function ReadBook() {
  const { id } = useParams();
  const book = books.find((b) => b.id === id);
  const [chapter, setChapter] = useState(0);

  if (!book) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Book not found.</p>
      </div>
    );
  }

  const totalChapters = book.content.length;

  return (
    <div className="min-h-screen bg-surface-warm">
      {/* Top bar */}
      <div className="sticky top-16 z-40 border-b bg-background/90 backdrop-blur">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <Link
            to={`/book/${book.id}`}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> {book.title}
          </Link>
          <span className="text-sm text-muted-foreground">
            {chapter + 1} / {totalChapters}
          </span>
        </div>
      </div>

      {/* Content */}
      <article className="container mx-auto max-w-2xl px-4 py-12">
        <div className="prose prose-lg mx-auto font-body">
          {book.content[chapter].split("\n").map((paragraph, i) => (
            <p
              key={i}
              className={`leading-relaxed text-foreground/90 ${i === 0 ? "font-display text-xl font-semibold text-foreground" : ""}`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-between">
          <Button
            variant="outline"
            disabled={chapter === 0}
            onClick={() => {
              setChapter((c) => c - 1);
              window.scrollTo(0, 0);
            }}
          >
            <ChevronLeft className="mr-1 h-4 w-4" /> Previous
          </Button>
          <Button
            variant="outline"
            disabled={chapter === totalChapters - 1}
            onClick={() => {
              setChapter((c) => c + 1);
              window.scrollTo(0, 0);
            }}
          >
            Next <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </article>
    </div>
  );
}
