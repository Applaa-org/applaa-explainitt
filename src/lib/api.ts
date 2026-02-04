import { concepts, type Concept } from '../data/concepts';

export async function getConcepts(): Promise<Concept[]> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return concepts;
}

export async function getConceptById(id: string): Promise<Concept | undefined> {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const staticConcept = concepts.find(c => c.id === id);
  if (staticConcept) return staticConcept;

  const topicName = id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  
  return {
    id: id,
    title: topicName,
    category: 'General Knowledge',
    summary: `A simplified look at the concept of ${topicName}.`,
    explanation: `The concept of ${topicName} is all about how different parts of a system work together. Imagine you have a big puzzle, and ${topicName} is one of the most important pieces that helps the whole picture make sense. It's a fundamental idea that helps us understand the world around us better by breaking down complex actions into simple, manageable steps.`,
    example: `Think of ${topicName} like learning to ride a bike. At first, it seems complicated with all the balancing and pedaling, but once you understand the core idea, it becomes second nature and helps you get where you need to go much faster!`,
    icon: 'Sparkles',
    difficulty: 'Medium',
    isGenerated: true
  };
}

export async function searchConcepts(query: string): Promise<Concept[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const lowerQuery = query.toLowerCase();
  
  const filtered = concepts.filter(c => 
    c.title.toLowerCase().includes(lowerQuery) || 
    c.summary.toLowerCase().includes(lowerQuery) ||
    c.category.toLowerCase().includes(lowerQuery)
  );

  if (filtered.length === 0 && query.length > 2) {
    return [{
      id: query.toLowerCase().replace(/\s+/g, '-'),
      title: query,
      category: 'New Topic',
      summary: `Click to generate a simple explanation for "${query}"`,
      explanation: '',
      example: '',
      icon: 'Sparkles',
      difficulty: 'Medium',
      isGenerated: true
    }];
  }

  return filtered;
}

export async function getCategories(): Promise<string[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const categories = concepts.map(c => c.category);
  return Array.from(new Set(categories)).sort();
}

export async function getConceptsByCategory(category: string): Promise<Concept[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  return concepts.filter(c => c.category === category);
}