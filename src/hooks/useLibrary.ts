import { useState, useEffect } from 'react';
import { Book } from '../types/Book';

export const useLibrary = () => {
  const [books, setBooks] = useState<Book[]>([]);

  // Initialize with the same books from Java backend
  useEffect(() => {
    const initialBooks: Book[] = [
      { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '12345' },
      { title: '1984', author: 'George Orwell', isbn: '67890' },
      { title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '54321' }
    ];
    setBooks(initialBooks);
  }, []);

  const addBook = (book: Book) => {
    const bookExists = books.some(existingBook => existingBook.isbn === book.isbn);
    if (bookExists) {
      alert('A book with this ISBN already exists!');
      return false;
    }
    setBooks(prev => [...prev, book]);
    return true;
  };

  const removeBook = (isbn: string) => {
    setBooks(prev => prev.filter(book => book.isbn !== isbn));
  };

  const searchBooks = (searchTerm: string) => {
    if (!searchTerm.trim()) return books;
    
    const term = searchTerm.toLowerCase();
    return books.filter(book =>
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.isbn.toLowerCase().includes(term)
    );
  };

  return {
    books,
    addBook,
    removeBook,
    searchBooks
  };
};