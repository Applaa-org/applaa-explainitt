import { Link } from '@tanstack/react-router';
import { Lightbulb, Search, BookOpen, Info } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <Lightbulb className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
            ExplainIt
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            to="/" 
            className="text-gray-600 hover:text-orange-600 font-medium transition-colors flex items-center space-x-1"
          >
            <Search className="w-4 h-4" />
            <span>Explore</span>
          </Link>
          <Link 
            to="/categories" 
            className="text-gray-600 hover:text-orange-600 font-medium transition-colors flex items-center space-x-1"
          >
            <BookOpen className="w-4 h-4" />
            <span>Categories</span>
          </Link>
          <Link 
            to="/about" 
            className="text-gray-600 hover:text-orange-600 font-medium transition-colors flex items-center space-x-1"
          >
            <Info className="w-4 h-4" />
            <span>About</span>
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full font-medium transition-all shadow-md hover:shadow-lg active:scale-95">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}