import React from 'react';
import { BookOpen, Users, Hash } from 'lucide-react';
import { Book } from '../types/Book';

interface LibraryStatsProps {
  books: Book[];
}

export const LibraryStats: React.FC<LibraryStatsProps> = ({ books }) => {
  const totalBooks = books.length;
  const uniqueAuthors = new Set(books.map(book => book.author)).size;
  const recentlyAdded = books.slice(-3).length;

  const stats = [
    {
      label: 'Total Books',
      value: totalBooks,
      icon: BookOpen,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      label: 'Authors',
      value: uniqueAuthors,
      icon: Users,
      color: 'text-emerald-600 bg-emerald-100'
    },
    {
      label: 'Recently Added',
      value: recentlyAdded,
      icon: Hash,
      color: 'text-purple-600 bg-purple-100'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
            <div className="flex items-center">
              <div className={`rounded-lg p-3 ${stat.color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};