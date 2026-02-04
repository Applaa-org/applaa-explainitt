import { Link } from '@tanstack/react-router';
import { Concept } from '../data/concepts';
import * as Icons from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface ConceptCardProps {
  concept: Concept;
}

export default function ConceptCard({ concept }: ConceptCardProps) {
  // @ts-ignore - Dynamic icon component
  const IconComponent = Icons[concept.icon] || Icons.HelpCircle;

  const difficultyColor = {
    Easy: 'bg-green-100 text-green-700 border-green-200',
    Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    Hard: 'bg-red-100 text-red-700 border-red-200'
  }[concept.difficulty];

  return (
    <Link 
      to="/explain/$id" 
      params={{ id: concept.id }} 
      className="block group"
    >
      <Card className="h-full border-gray-200/50 hover:border-orange-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white/50 backdrop-blur-sm overflow-hidden">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start mb-2">
            <div className={`p-2 rounded-lg bg-orange-50 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors`}>
              <IconComponent className="w-6 h-6" />
            </div>
            <Badge variant="outline" className={difficultyColor}>
              {concept.difficulty}
            </Badge>
          </div>
          <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors">
            {concept.title}
          </CardTitle>
          <p className="text-sm font-medium text-orange-500 uppercase tracking-wider">
            {concept.category}
          </p>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 line-clamp-2">
            {concept.summary}
          </p>
        </CardContent>
        <CardFooter className="pt-0 flex justify-between items-center">
          <span className="text-sm font-semibold text-orange-600 flex items-center group-hover:translate-x-1 transition-transform">
            Learn more <ArrowRight className="ml-1 w-4 h-4" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}