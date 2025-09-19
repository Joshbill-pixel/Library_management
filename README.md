# Library Management System

A modern, responsive web application for managing book collections, built with React, TypeScript, and Tailwind CSS. This frontend application mirrors the functionality of a Java backend library management system.

![Library Management System](https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400&fit=crop)

## ✨ Features

- **📚 Book Management**: Add, remove, and display books in your collection
- **🔍 Smart Search**: Search books by title, author, or ISBN
- **📊 Library Statistics**: View total books, unique authors, and recently added items
- **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **🎨 Modern UI**: Clean, intuitive interface with smooth animations
- **⚡ Real-time Updates**: Instant feedback for all operations

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Linting**: ESLint with TypeScript support

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (version 16 or higher)
- npm or yarn package manager

## 🏃‍♂️ Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Joshbill-pixel/Library_management.git
   cd library-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AddBookForm.tsx  # Form for adding new books
│   ├── BookCard.tsx     # Individual book display card
│   ├── LibraryStats.tsx # Statistics dashboard
│   └── SearchBar.tsx    # Search functionality
├── hooks/               # Custom React hooks
│   └── useLibrary.ts    # Library management logic
├── types/               # TypeScript type definitions
│   └── Book.ts          # Book interface
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles and Tailwind imports
```

## 🎯 Core Functionality

### Book Operations
- **Add Book**: Create new book entries with title, author, and ISBN
- **Remove Book**: Delete books from the collection with confirmation
- **Display Books**: View all books in a responsive grid layout

### Search & Filter
- **Real-time Search**: Filter books as you type
- **Multi-field Search**: Search across title, author, and ISBN fields
- **Clear Search**: Easy reset functionality

### Statistics
- **Total Books**: Count of all books in the collection
- **Unique Authors**: Number of different authors
- **Recently Added**: Count of recently added books

## 🎨 Design Features

- **Color Scheme**: Professional blue and emerald palette
- **Typography**: Clean, readable font hierarchy
- **Spacing**: Consistent 8px spacing system
- **Animations**: Smooth hover effects and transitions
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: 
  - Mobile: Single column layout
  - Tablet: Two column grid
  - Desktop: Three column grid
- **Touch Friendly**: Large tap targets for mobile users

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Vercel
1. Connect your GitHub repository
2. Vercel will auto-detect React and configure build settings
3. Deploy automatically on every push

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "gh-pages -d dist"`
3. Run: `npm run build && npm run deploy`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Icons provided by [Lucide React](https://lucide.dev/)
- Images from [Pexels](https://www.pexels.com/)
- Built with [Vite](https://vitejs.dev/) and [React](https://reactjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

If you have any questions or need help, please open an issue in the GitHub repository.

---

**Happy Reading! 📚**