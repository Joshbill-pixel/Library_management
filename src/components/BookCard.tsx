import React from 'react';
import { Trash2, BookOpen, User, Hash } from 'lucide-react';
import { Book } from '../types/Book';

interface BookCardProps {
  book: Book;
  onRemove: (isbn: string) => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onRemove }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 border border-gray-100">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
              {book.title}
            </h3>
          </div>
          
          <div className="flex items-center gap-2 mb-2">
            <User className="h-4 w-4 text-gray-500" />
            <p className="text-gray-700">{book.author}</p>
          </div>
          
          <div className="flex items-center gap-2 mb-4">
            <Hash className="h-4 w-4 text-gray-500" />
            <p className="text-sm text-gray-600 font-mono">{book.isbn}</p>
          </div>
        </div>
        
        <button
          onClick={() => onRemove(book.isbn)}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 transition-colors duration-200"
          aria-label="Remove book"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};