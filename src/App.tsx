import React, { useState } from 'react';
import { Library, BookOpen } from 'lucide-react';
import { useLibrary } from './hooks/useLibrary';
import { BookCard } from './components/BookCard';
import { AddBookForm } from './components/AddBookForm';
import { SearchBar } from './components/SearchBar';
import { LibraryStats } from './components/LibraryStats';

function App() {
  const { books, addBook, removeBook, searchBooks } = useLibrary();
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredBooks = searchBooks(searchTerm);

  const handleRemoveBook = (isbn: string) => {
    const book = books.find(b => b.isbn === isbn);
    if (book && window.confirm(`Are you sure you want to remove "${book.title}"?`)) {
      removeBook(isbn);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg">
              <Library className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Library Management System</h1>
              <p className="text-gray-600">Manage your book collection with ease</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <LibraryStats books={books} />

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        {/* Add Book Form */}
        <div className="mb-8">
          <AddBookForm onAddBook={addBook} />
        </div>

        {/* Books Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {searchTerm ? `Search Results (${filteredBooks.length})` : `Library Collection (${books.length})`}
            </h2>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md border border-gray-100 p-12 text-center">
              <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchTerm ? 'No books found' : 'No books in library'}
              </h3>
              <p className="text-gray-600">
                {searchTerm 
                  ? 'Try adjusting your search terms or add a new book to get started.'
                  : 'Start building your library by adding your first book.'
                }
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.isbn}
                  book={book}
                  onRemove={handleRemoveBook}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;