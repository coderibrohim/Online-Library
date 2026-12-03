import { Link } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";
import { BookmarkX, BookOpen, Star } from "lucide-react";

const MyLibrary = () => {
  const { savedBooks, removeFromLibrary } = useLibrary();

  return (
    <div className="py-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">My Library</h1>
        <p className="text-zinc-400">
          Your personal collection of saved books.
        </p>
      </div>

      {savedBooks.length === 0 ? (
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6">
            <BookOpen size={36} className="text-zinc-500" />
          </div>

          <h2 className="text-xl font-semibold text-white mb-2">
            Your library is empty
          </h2>

          <p className="text-zinc-500 text-sm max-w-sm mb-6">
            You haven't saved any books yet. Explore books and add your
            favorites to your library.
          </p>

          <Link
            to="/explore"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg transition"
          >
            Explore Books
          </Link>
        </div>
      ) : (
        <>
          <p className="text-sm text-zinc-500 mb-6">
            {savedBooks.length} saved books
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {savedBooks.map((book) => (
              <div
                key={book.key}
                className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-emerald-500/60 transition-all flex flex-col"
              >
                <Link to={`/books/${book.key.split("/").pop()}`}>
                  <div className="h-64 bg-zinc-800 overflow-hidden">
                    {book.cover_i ? (
                      <img
                        src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-500">
                        <BookOpen size={42} />
                      </div>
                    )}
                  </div>
                </Link>

                <div className="p-4 flex flex-col flex-1">
                  <Link to={`/books/${book.key.split("/").pop()}`}>
                    <h2 className="text-white font-semibold text-sm line-clamp-2 min-h-10">
                      {book.title}
                    </h2>
                  </Link>

                  <p className="text-zinc-400 text-xs mt-2 line-clamp-1">
                    {book.author_name?.[0] || "Unknown author"}
                  </p>

                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-zinc-800">
                    <div className="flex items-center gap-1.5 text-sm text-amber-400">
                      <Star size={15} />
                      <span>
                        {book.ratings_average
                          ? book.ratings_average.toFixed(1)
                          : "N/A"}
                      </span>
                    </div>

                    <button
                      onClick={() => removeFromLibrary(book.key)}
                      className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 transition"
                    >
                      <BookmarkX size={16} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MyLibrary;
