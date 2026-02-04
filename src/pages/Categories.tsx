import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import ConceptCard from '@/components/ConceptCard';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { getCategories, getConceptsByCategory } from '@/lib/api';
import { Concept } from '../data/concepts';
import { BookOpen, ChevronRight, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Categories() {
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const cats = await getCategories();
      setCategories(cats);
      if (cats.length > 0) {
        setSelectedCategory(cats[0]);
      }
      setLoading(false);
    }
    load();
  }, []);

  useEffect(() => {
    async function loadConcepts() {
      if (selectedCategory) {
        setLoading(true);
        const data = await getConceptsByCategory(selectedCategory);
        setConcepts(data);
        setLoading(false);
      }
    }
    loadConcepts();
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Explore by Subject</h1>
            <p className="text-gray-600">Browse our collection of simplified school concepts by category.</p>
          </div>
          <div className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-2">
            <GraduationCap className="w-4 h-4" />
            <span>{categories.length} Subjects Available</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Categories */}
          <div className="lg:col-span-1 space-y-2">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">Categories</h3>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all flex items-center justify-between group ${
                  selectedCategory === cat
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-200'
                    : 'bg-white text-gray-600 hover:bg-orange-50 border border-gray-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <BookOpen className={`w-5 h-5 ${selectedCategory === cat ? 'text-white' : 'text-orange-500'}`} />
                  <span>{cat}</span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${selectedCategory === cat ? 'translate-x-1' : 'opacity-0 group-hover:opacity-100'}`} />
              </button>
            ))}
          </div>

          {/* Concepts Grid */}
          <div className="lg:col-span-3">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">
                {selectedCategory} <span className="text-gray-400 font-normal text-lg ml-2">({concepts.length} topics)</span>
              </h2>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 4].map((i) => (
                  <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-2xl" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {concepts.map((concept) => (
                  <ConceptCard key={concept.id} concept={concept} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-20">
        <MadeWithApplaa />
      </footer>
    </div>
  );
}