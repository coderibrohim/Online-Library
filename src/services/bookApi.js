export const getBooks = async (query = "harry potter") => {
  const response = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(
      query
    )}&limit=100&fields=key,title,author_name,cover_i,first_publish_year,edition_count,language,ratings_average,ia,ebook_access`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  const data = await response.json();

  return data;
};

export const getBookDetails = async (id) => {
  const response = await fetch(`https://openlibrary.org/works/${id}.json`);

  if (!response.ok) {
    throw new Error("Failed to fetch book details");
  }

  return await response.json();
};
