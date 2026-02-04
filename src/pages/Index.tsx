import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import ConceptCard from '@/components/ConceptCard';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { searchConcepts, getConcepts } from '@/lib/api';
import { Concept } from '../data/concepts';
import { Input } from '@/components/ui/input';
import { Search, Sparkles, BookOpen, GraduationCap } from 'lucide-react';

export default function Index() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Concept[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getConcepts();
      setResults(data);
      setLoading(false);
    }
    load();
  }, []);

  const handleSearch = async (val: string) => {
    setQuery(val);
    if (val.trim() === '') {
      const data = await getConcepts();
      setResults(data);
    } else {
      const data = await searchConcepts(val);
      setResults(data);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-100/50 via-white to-yellow-100/50 -z-10" />
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-6 animate-bounce">
            <Sparkles className="w-4 h-4" />
            <span>Learning made fun and easy!</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Understand <span className="text-orange-500">Anything</span> <br />
            in Seconds.
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            We take complex school topics and explain them in simple language with real-world examples. Perfect for students of all ages!
          </p>

          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="text-gray-400 w-6 h-6 group-focus-within:text-orange-500 transition-colors" />
            </div>
            <Input 
              type="text"
              placeholder="What do you want to learn today? (e.g. Photosynthesis, Gravity...)"
              className="w-full h-16 pl-14 pr-6 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:ring-orange-500 text-lg shadow-xl transition-all"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg">
              <BookOpen className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              {query ? `Search Results for "${query}"` : 'Popular Topics'}
            </h2>
          </div>
          <div className="hidden md:flex items-center space-x-2 text-gray-500 font-medium">
            <GraduationCap className="w-5 h-5" />
            <span>{results.length} Topics Available</span>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((concept) => (
              <ConceptCard key={concept.id} concept={concept} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No topics found</h3>
            <p className="text-gray-500">Try searching for something else, like "Science" or "Math".</p>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Simple Language</h3>
              <p className="text-gray-600">No confusing jargon. We use words you already know to explain things you don't.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Real Examples</h3>
              <p className="text-gray-600">Every concept comes with a relatable example to help it stick in your memory.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <GraduationCap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Study Better</h3>
              <p className="text-gray-600">Perfect for quick reviews before a test or when you're starting a new unit.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-auto">
        <MadeWithApplaa />
      </footer>
    </div>
  );
}