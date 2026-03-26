import { Link } from "react-router-dom";

export function BookCard({ book }) {
  return (
    <Link
      to={`/book/${book.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    >
      <div className="aspect-2/3 overflow-hidden bg-muted">
        <img
          src={book.cover}
          alt={book.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="mb-1 text-xs font-medium uppercase tracking-wider text-accent">
          {book.genre}
        </span>
        <h3 className="font-display text-lg font-semibold leading-tight text-card-foreground group-hover:text-primary transition-colors">
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground/80">
          {book.description}
        </p>
      </div>
    </Link>
  );
}
