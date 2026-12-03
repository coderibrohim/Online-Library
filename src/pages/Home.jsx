import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  TrendingUp,
  Library,
  Search,
  Bookmark,
  Star,
  Quote,
} from "lucide-react";
import { getBooks } from "../services/bookApi";
import BookSkeleton from "../components/BookSkeleton";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getBooks("popular books");

        setBooks(data.docs.slice(0, 8));
      } catch (err) {
        setError("Kitoblarni yuklashda xatolik yuz berdi.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className="space-y-20 pb-12">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/70 p-8 md:p-14">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 grid items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
              <Sparkles size={16} />
              Discover your next favorite book
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              Discover a world of
              <span className="text-emerald-400"> stories.</span>
            </h1>

            <p className="mt-6 max-w-lg leading-7 text-zinc-400">
              Explore thousands of books, discover new authors and build your
              own personal library. Your next great read starts here.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-emerald-400"
              >
                Explore Books
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/mylibrary"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-6 py-3 font-medium text-white transition hover:border-emerald-500 hover:text-emerald-400"
              >
                <Library size={18} />
                My Library
              </Link>
            </div>

            <div className="mt-10 flex gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white">Thousands</h3>
                <p className="mt-1 text-sm text-zinc-500">Of books</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">Free</h3>
                <p className="mt-1 text-sm text-zinc-500">To explore</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">Personal</h3>
                <p className="mt-1 text-sm text-zinc-500">Library</p>
              </div>
            </div>
          </div>

          <div className="relative hidden h-[400px] items-center justify-center md:flex">
            <div className="absolute h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative flex -rotate-6 gap-4">
              <img
                src="https://covers.openlibrary.org/b/id/10521270-L.jpg"
                alt="Book cover"
                className="h-64 w-44 rounded-xl object-cover shadow-2xl shadow-black/50"
              />

              <img
                src="https://covers.openlibrary.org/b/id/12547191-L.jpg"
                alt="Book cover"
                className="mt-12 h-64 w-44 rotate-12 rounded-xl object-cover shadow-2xl shadow-black/50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED BOOKS */}
      <section>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-emerald-400">
              <TrendingUp size={18} />
              <span className="text-sm font-medium">
                Discover something new
              </span>
            </div>

            <h2 className="text-3xl font-bold text-white">Popular Books</h2>

            <p className="mt-2 text-zinc-500">Explore books readers love.</p>
          </div>

          <Link
            to="/explore"
            className="hidden items-center gap-2 text-sm font-medium text-emerald-400 transition hover:text-emerald-300 sm:flex"
          >
            View all
            <ArrowRight size={16} />
          </Link>
        </div>

        {error && (
          <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
            {error}
          </p>
        )}

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
                <BookSkeleton key={index} />
              ))
            : books.map((book) => (
                <Link
                  key={book.key}
                  to={`/books/${book.key.split("/").pop()}`}
                  className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/50"
                >
                  <div className="relative flex h-56 items-center justify-center overflow-hidden bg-zinc-800 p-4 sm:h-64">
                    {book.cover_i ? (
                      <img
                        src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                        alt={book.title}
                        className="h-full max-w-full rounded-lg object-cover shadow-xl transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <BookOpen size={48} className="text-zinc-600" />
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="line-clamp-1 font-semibold text-white transition group-hover:text-emerald-400">
                      {book.title}
                    </h3>

                    <p className="mt-2 line-clamp-1 text-sm text-zinc-500">
                      {book.author_name?.[0] || "Unknown author"}
                    </p>

                    <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                      <span className="flex items-center gap-1">
                        <Star size={14} className="text-yellow-500" />
                        {book.ratings_average
                          ? book.ratings_average.toFixed(1)
                          : "No rating"}
                      </span>

                      <span>{book.first_publish_year || "Year unknown"}</span>
                    </div>
                  </div>
                </Link>
              ))}
        </div>

        <Link
          to="/explore"
          className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-zinc-800 py-3 text-sm font-medium text-zinc-300 transition hover:border-emerald-500 hover:text-emerald-400 sm:hidden"
        >
          View all books
          <ArrowRight size={16} />
        </Link>
      </section>

      {/* CATEGORIES */}
      <section>
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2 text-emerald-400">
            <Bookmark size={18} />
            <span className="text-sm font-medium">Find your interest</span>
          </div>

          <h2 className="text-3xl font-bold text-white">Browse Categories</h2>

          <p className="mt-2 text-zinc-500">
            Find books that match your interests.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { name: "Fantasy", query: "fantasy", icon: "🐉" },
            { name: "Science", query: "science", icon: "🔬" },
            { name: "History", query: "history", icon: "🏛️" },
            { name: "Fiction", query: "fiction", icon: "📖" },
          ].map((category) => (
            <Link
              key={category.name}
              to={`/explore?category=${category.query}`}
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-emerald-500/50 hover:bg-emerald-500/5"
            >
              <span className="text-3xl">{category.icon}</span>

              <h3 className="mt-4 font-semibold text-white transition group-hover:text-emerald-400">
                {category.name}
              </h3>

              <p className="mt-1 text-sm text-zinc-500">Explore collection</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-zinc-900 p-8 text-center md:p-14">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
          <BookOpen size={28} />
        </div>

        <h2 className="mt-6 text-3xl font-bold text-white md:text-4xl">
          Your next favorite book is waiting.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-zinc-400">
          Start exploring, save your favorite books and create a personal
          collection that grows with you.
        </p>

        <Link
          to="/explore"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-3 font-semibold text-zinc-950 transition hover:bg-emerald-400"
        >
          Start Exploring
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
};

export default Home;
