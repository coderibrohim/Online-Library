import { createContext, useContext, useState } from "react";

const LibraryContext = createContext();

export const LibraryProvider = ({ children }) => {
  const [savedBooks, setSavedBooks] = useState(() => {
    const storedBooks = localStorage.getItem("myLibrary");

    return storedBooks ? JSON.parse(storedBooks) : [];
  });

  const addToLibrary = (book) => {
    const alreadySaved = savedBooks.some(
      (savedBook) => savedBook.key === book.key
    );

    if (alreadySaved) return;

    const updatedBooks = [...savedBooks, book];

    setSavedBooks(updatedBooks);
    localStorage.setItem("myLibrary", JSON.stringify(updatedBooks));
  };

  const removeFromLibrary = (bookKey) => {
    const updatedBooks = savedBooks.filter((book) => book.key !== bookKey);

    setSavedBooks(updatedBooks);
    localStorage.setItem("myLibrary", JSON.stringify(updatedBooks));
  };

  const isSaved = (bookKey) => {
    return savedBooks.some((book) => book.key === bookKey);
  };

  return (
    <LibraryContext.Provider
      value={{ savedBooks, addToLibrary, removeFromLibrary, isSaved }}
    >
      {children}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => useContext(LibraryContext);
