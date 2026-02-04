import { concepts, type Concept } from '../data/concepts';

export async function getConcepts(): Promise<Concept[]> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return concepts;
}

export async function getConceptById(id: string): Promise<Concept | undefined> {
  await new Promise(resolve => setTimeout(resolve, 800)); // Longer delay to simulate "thinking"
  
  const staticConcept = concepts.find(c => c.id === id);
  if (staticConcept) return staticConcept;

  // Intelligent Fallback Logic
  const topicName = id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  
  // Determine a likely category based on keywords
  let category = 'General Knowledge';
  let icon = 'Sparkles';
  
  const lowerTopic = topicName.toLowerCase();
  if (lowerTopic.includes('war') || lowerTopic.includes('king') || lowerTopic.includes('empire') || lowerTopic.includes('century')) {
    category = 'History';
    icon = 'History';
  } else if (lowerTopic.includes('math') || lowerTopic.includes('number') || lowerTopic.includes('equation') || lowerTopic.includes('geometry')) {
    category = 'Math';
    icon = 'Calculator';
  } else if (lowerTopic.includes('animal') || lowerTopic.includes('plant') || lowerTopic.includes('body') || lowerTopic.includes('organ')) {
    category = 'Biology';
    icon = 'Dna';
  } else if (lowerTopic.includes('star') || lowerTopic.includes('planet') || lowerTopic.includes('space') || lowerTopic.includes('galaxy')) {
    category = 'Astronomy';
    icon = 'Star';
  } else if (lowerTopic.includes('force') || lowerTopic.includes('energy') || lowerTopic.includes('motion')) {
    category = 'Physics';
    icon = 'Zap';
  }

  return {
    id: id,
    title: topicName,
    category: category,
    summary: `A simplified guide to understanding the core principles of ${topicName}.`,
    explanation: `${topicName} is a fascinating subject that helps us understand how a specific part of our world operates. At its heart, ${topicName} is about the relationship between different elements and how they interact to create a result. Whether it's a physical process, a historical event, or a mathematical rule, ${topicName} provides the framework for how things are organized and why they happen the way they do. By breaking it down, we can see that even the most complex parts of ${topicName} are built on simple, logical steps that anyone can follow.`,
    example: `Think of ${topicName} like a recipe for your favorite meal. You might have many different ingredients and steps, but when you follow them in order, you get a perfect result. ${topicName} works the same way—it's a set of "ingredients" and "rules" that come together to make something important happen in our universe!`,
    icon: icon,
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

  if (filtered.length === 0 && query.length > 1) {
    return [{
      id: query.toLowerCase().replace(/\s+/g, '-'),
      title: query,
      category: 'New Topic',
      summary: `Click to generate a custom explanation for "${query}"`,
      explanation: '',
      example: '',
      icon: 'Wand2',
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