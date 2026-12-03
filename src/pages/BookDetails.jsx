import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  Layers3,
  Library,
  Bookmark,
} from "lucide-react";
import { getBookDetails } from "../services/bookApi";
import { useLibrary } from "../context/LibraryContext";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToLibrary, removeFromLibrary, isSaved } = useLibrary();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getBookDetails(id);
        setBook(data);
      } catch (err) {
        setError("Kitob ma'lumotlarini olishda xatolik yuz berdi.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 border-4 border-zinc-700 border-t-emerald-500 rounded-full animate-spin"></div>
        <p className="text-zinc-400">Loading book details...</p>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <BookOpen size={48} className="text-zinc-600 mb-4" />

        <h2 className="text-xl font-semibold text-white mb-2">
          Something went wrong
        </h2>

        <p className="text-red-400 mb-6">{error || "Kitob topilmadi."}</p>

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg transition"
        >
          <ArrowLeft size={18} />
          Go Back
        </button>
      </div>
    );
  }

  const coverId = book.covers?.find((cover) => cover > 0);

  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : null;

  const description =
    typeof book.description === "string"
      ? book.description
      : book.description?.value;

  const bookKey = `/works/${id}`;

  return (
    <div className="py-8">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-zinc-400 hover:text-emerald-400 transition mb-8"
      >
        <ArrowLeft size={20} />
        Back to books
      </button>

      {/* Book information */}
      <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10">
        {/* Cover */}
        <div className="flex justify-center md:justify-start">
          <div className="w-full max-w-[280px] h-[400px] bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl flex items-center justify-center">
            {coverUrl ? (
              <img
                src={coverUrl}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-zinc-600">
                <BookOpen size={60} />
                <span>No Cover Available</span>
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div>
          <span className="inline-flex items-center gap-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full text-sm mb-5">
            <Library size={15} />
            Book Details
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-5">
            {book.title || "Untitled Book"}
          </h1>

          {/* Save to Library */}
          <button
            onClick={() => {
              if (isSaved(bookKey)) {
                removeFromLibrary(bookKey);
              } else {
                addToLibrary({
                  ...book,
                  key: bookKey,
                  cover_i: coverId,
                });
              }
            }}
            className={`flex items-center gap-2 px-5 py-3 rounded-lg border transition mb-6 ${
              isSaved(bookKey)
                ? "bg-emerald-500/10 border-emerald-500 text-emerald-400"
                : "bg-emerald-500 border-emerald-500 text-white hover:bg-emerald-600"
            }`}
          >
            <Bookmark
              size={18}
              fill={isSaved(bookKey) ? "currentColor" : "none"}
            />
            {isSaved(bookKey) ? "Remove from Library" : "Save to Library"}
          </button>

          {/* Publish date */}
          {book.first_publish_date && (
            <div className="flex items-center gap-3 text-zinc-400 mb-6">
              <CalendarDays size={19} className="text-emerald-400" />
              <span>First published: {book.first_publish_date}</span>
            </div>
          )}

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-3">
              About this book
            </h2>

            <p className="text-zinc-400 leading-7">
              {description || "No description available for this book."}
            </p>
          </div>

          {/* Subjects */}
          {book.subjects?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Layers3 size={19} className="text-emerald-400" />
                <h2 className="text-xl font-semibold text-white">Subjects</h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {book.subjects.slice(0, 12).map((subject, index) => (
                  <span
                    key={`${subject}-${index}`}
                    className="px-3 py-2 text-sm rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
