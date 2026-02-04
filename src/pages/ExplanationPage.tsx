import { useEffect, useState } from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { getConceptById } from '@/lib/api';
import { Concept } from '../data/concepts';
import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import * as Icons from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Lightbulb, Sparkles, AlertCircle, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ExplanationPage() {
  const { id } = useParams({ from: '/explain/$id' });
  const [concept, setConcept] = useState<Concept | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await getConceptById(id);
      setConcept(data || null);
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="flex items-center space-x-2 mb-8">
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-64 w-full rounded-3xl mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!concept) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Concept Not Found</h1>
          <p className="text-gray-600 mb-8">We couldn't find the topic you're looking for.</p>
          <Link to="/">
            <Button variant="default" className="bg-orange-500 hover:bg-orange-600">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // @ts-ignore
  const IconComponent = Icons[concept.icon] || Icons.HelpCircle;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <Link to="/" className="inline-flex items-center text-orange-600 hover:text-orange-700 font-medium mb-8 group">
          <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
          Back to Explore
        </Link>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className={`p-8 md:p-12 text-white ${concept.isGenerated ? 'bg-gradient-to-r from-purple-600 to-blue-600' : 'bg-gradient-to-r from-orange-500 to-yellow-500'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
                  <IconComponent className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-white/80 font-medium uppercase tracking-widest text-sm">
                    {concept.category} • {concept.difficulty}
                  </p>
                  <h1 className="text-4xl md:text-5xl font-bold">{concept.title}</h1>
                </div>
              </div>
              {concept.isGenerated && (
                <div className="hidden md:flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
                  <Wand2 className="w-3 h-3" />
                  <span>AI GENERATED</span>
                </div>
              )}
            </div>
            <p className="text-xl text-white/90 max-w-2xl">
              {concept.summary}
            </p>
          </div>

          <div className="p-8 md:p-12 space-y-12">
            <section>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">The Simple Explanation</h2>
              </div>
              <div className="prose prose-orange max-w-none">
                <p className="text-xl text-gray-700 leading-relaxed bg-blue-50/30 p-6 rounded-2xl border border-blue-100/50">
                  {concept.explanation}
                </p>
              </div>
            </section>

            <section>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Let's Look at an Example</h2>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border border-purple-100">
                <p className="text-lg text-gray-800 italic leading-relaxed">
                  "{concept.example}"
                </p>
              </div>
            </section>

            <div className="pt-8 border-t border-gray-100">
              <div className="bg-gray-50 p-6 rounded-xl flex items-start space-x-4">
                <AlertCircle className="w-6 h-6 text-gray-400 flex-shrink-0 mt-1" />
                <p className="text-sm text-gray-500 italic">
                  {concept.isGenerated 
                    ? "This explanation was automatically generated to help you understand the core idea. Always verify complex topics with your teacher or textbook."
                    : "Remember: This is a simplified explanation to help you understand the core idea. Your teacher might use more specific scientific or technical terms in class!"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20">
        <MadeWithApplaa />
      </footer>
    </div>
  );
}