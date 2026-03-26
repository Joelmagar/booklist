import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Calendar, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { books } from "./Home";

export default function BookDetail() {
  const { id } = useParams();
  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Book not found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back to library
      </Link>

      <div className="grid gap-10 md:grid-cols-[280px_1fr]">
        <div className="overflow-hidden rounded-lg shadow-lg">
          <img
            src={book.cover}
            alt={book.title}
            className="h-auto w-full object-cover"
          />
        </div>

        <div>
          <span className="text-sm font-medium uppercase tracking-wider text-accent">
            {book.genre}
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold md:text-4xl">
            {book.title}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">by {book.author}</p>

          <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" /> {book.year}
            </span>
            <span className="flex items-center gap-1">
              <Layers className="h-4 w-4" /> {book.pages} pages
            </span>
          </div>

          <p className="mt-6 leading-relaxed text-foreground/90">
            {book.description}
          </p>

          <Button className="mt-8" size="lg" asChild>
            <Link to={`/read/${book.id}`}>
              <BookOpen className="mr-2 h-4 w-4" />
              Start Reading
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
