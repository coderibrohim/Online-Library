import { useEffect, useState } from "react";
import { getBooks } from "../services/bookApi";
import { Star, CalendarDays, BookOpen, Layers3, SearchX } from "lucide-react";
import BookSkeleton from "../components/BookSkeleton";
import { useOutletContext } from "react-router-dom";

const Explore = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { search } = useOutletContext();
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getBooks(debouncedSearch || "harry potter");
        setBooks(data.docs || []);
      } catch (err) {
        setError("Kitoblarni yuklashda xatolik yuz berdi.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [debouncedSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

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
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Explore Books</h1>
        <p className="text-zinc-400">Discover your next favorite book.</p>
      </div>

      {books.length === 0 ? (
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6">
            <SearchX size={36} className="text-zinc-500" />
          </div>

          <h2 className="text-xl font-semibold text-white mb-2">
            No books found
          </h2>

          <p className="text-zinc-500 text-sm max-w-sm">
            We couldn't find any books matching "{debouncedSearch}". Try
            searching with a different title or author.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {books.map((book) => (
            <div
              key={book.key}
              className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-emerald-500/60 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              <div className="h-64 bg-zinc-800 overflow-hidden shrink-0">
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
              </div>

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
                    <Layers3 size={14} className="text-emerald-500 shrink-0" />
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
          ))}
        </div>
      )}
    </div>
  );
};

export default Explore;
