import { useEffect, useState } from "react";
import { getBooks } from "../services/bookApi";
import {
  Star,
  CalendarDays,
  BookOpen,
  Layers3,
  SearchX,
  Bookmark,
} from "lucide-react";
import BookSkeleton from "../components/BookSkeleton";
import { useOutletContext, Link, useSearchParams } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";

const Explore = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { search } = useOutletContext();
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");

  const { addToLibrary, removeFromLibrary, isSaved } = useLibrary();

  // Fetch books
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError(null);

        let query = debouncedSearch.trim();

        if (category) {
          query = query
            ? `${query} subject:${category}`
            : `subject:${category}`;
        }

        const data = await getBooks(query || "harry potter");

        setBooks(data.docs || []);
        console.log(data.docs);
      } catch (err) {
        setError("Kitoblarni yuklashda xatolik yuz berdi.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [debouncedSearch, category]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Loading
  if (loading) {
    return (
      <div className="py-8">
        <div className="mb-10">
          <div className="h-8 w-48 bg-zinc-800 rounded animate-pulse mb-3"></div>
          <div className="h-4 w-64 bg-zinc-800 rounded animate-pulse"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {Array.from({ length: 10 }).map((_, index) => (
            <BookSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <p className="text-red-400 mb-4">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="bg-emerald-500 text-white px-5 py-2 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="py-8">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold text-white">
            {category
              ? `${category.charAt(0).toUpperCase() + category.slice(1)} Books`
              : "Explore Books"}
          </h1>

          {category && (
            <button
              onClick={() => setSearchParams({})}
              className="text-xs text-emerald-400 hover:text-emerald-300 transition"
            >
              Clear filter ✕
            </button>
          )}
        </div>

        <p className="text-zinc-400">
          {category
            ? `Explore books in the ${category} category.`
            : "Discover your next favorite book."}
        </p>
      </div>

      {/* Empty state */}
      {books.length === 0 ? (
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6">
            <SearchX size={36} className="text-zinc-500" />
          </div>

          <h2 className="text-xl font-semibold text-white mb-2">
            No books found
          </h2>

          <p className="text-zinc-500 text-sm max-w-sm">
            We couldn't find any books matching "{category || debouncedSearch}".
            Try searching with a different title or author.
          </p>

          {category && (
            <button
              onClick={() => setSearchParams({})}
              className="mt-5 rounded-lg bg-emerald-500 px-5 py-2 text-sm font-medium text-zinc-950 hover:bg-emerald-400 transition"
            >
              Clear category
            </button>
          )}
        </div>
      ) : (
        /* Books Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {books.map((book) => (
            <Link key={book.key} to={`/books/${book.key.split("/").pop()}`}>
              <div className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-emerald-500/60 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                {/* Book Cover */}
                <div className="relative h-64 bg-zinc-800 overflow-hidden shrink-0">
                  {book.cover_i ? (
                    <img
                      src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                      alt={book.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-500">
                      <BookOpen size={42} strokeWidth={1.5} />
                    </div>
                  )}

                  {/* Save Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();

                      if (isSaved(book.key)) {
                        removeFromLibrary(book.key);
                      } else {
                        addToLibrary(book);
                      }
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-lg border backdrop-blur-md transition ${
                      isSaved(book.key)
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                        : "bg-zinc-950/70 border-zinc-700 text-zinc-300 hover:text-emerald-400 hover:border-emerald-500"
                    }`}
                    title={
                      isSaved(book.key)
                        ? "Remove from library"
                        : "Save to library"
                    }
                  >
                    <Bookmark
                      size={18}
                      fill={isSaved(book.key) ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                {/* Book Info */}
                <div className="p-4 flex flex-col flex-1">
                  <h2 className="text-white font-semibold text-sm leading-5 line-clamp-2 min-h-10">
                    {book.title}
                  </h2>

                  <p className="text-zinc-400 text-xs mt-2 line-clamp-1">
                    {book.author_name?.[0] || "Unknown author"}
                  </p>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-2 text-zinc-400 text-xs">
                      <CalendarDays
                        size={14}
                        className="text-emerald-500 shrink-0"
                      />
                      <span>{book.first_publish_year || "Year unknown"}</span>
                    </div>

                    <div className="flex items-center gap-2 text-zinc-400 text-xs">
                      <Layers3
                        size={14}
                        className="text-emerald-500 shrink-0"
                      />
                      <span>{book.edition_count || 0} Editions</span>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-zinc-800">
                    <div className="flex items-center gap-1.5 text-sm text-amber-400">
                      <Star size={15} />
                      <span>
                        {book.ratings_average
                          ? book.ratings_average.toFixed(1)
                          : "N/A"}
                      </span>
                    </div>

                    <span className="text-xs text-zinc-500">
                      {book.language?.[0]?.toUpperCase() || "N/A"}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Explore;
