const BookSkeleton = () => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden animate-pulse flex flex-col">
      {/* Cover skeleton */}
      <div className="h-64 bg-zinc-800 shrink-0"></div>

      {/* Info skeleton */}
      <div className="p-4 flex flex-col flex-1">
        <div className="h-4 bg-zinc-800 rounded w-4/5"></div>

        <div className="h-3 bg-zinc-800 rounded w-2/3 mt-3"></div>

        <div className="mt-5 space-y-3">
          <div className="h-3 bg-zinc-800 rounded w-1/2"></div>
          <div className="h-3 bg-zinc-800 rounded w-2/3"></div>
        </div>

        <div className="mt-auto pt-4 flex justify-between">
          <div className="h-4 bg-zinc-800 rounded w-10"></div>
          <div className="h-4 bg-zinc-800 rounded w-8"></div>
        </div>
      </div>
    </div>
  );
};

export default BookSkeleton;
