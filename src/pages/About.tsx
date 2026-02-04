import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { ShieldCheck, GraduationCap, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Making Learning <span className="text-orange-500">Simple</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            ExplainIt was built with one goal: to take complex school concepts and break them down into language that anyone can understand.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Educational</h3>
            <p className="text-gray-600">Focused on core curriculum topics from science to social studies.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Safe & Simple</h3>
            <p className="text-gray-600">Language designed for students, avoiding jargon and complexity.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Built for You</h3>
            <p className="text-gray-600">Created to help students who feel stuck or overwhelmed by textbooks.</p>
          </div>
        </div>

        <div className="bg-orange-600 rounded-3xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Important Disclaimer</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            ExplainIt is an educational tool designed to supplement learning. It is not a replacement for teachers, textbooks, or formal classroom instruction. Always consult your teacher for specific academic guidance.
          </p>
        </div>
      </main>

      <footer className="border-t border-gray-200 mt-20">
        <MadeWithApplaa />
      </footer>
    </div>
  );
}