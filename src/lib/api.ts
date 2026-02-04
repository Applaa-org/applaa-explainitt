import { concepts, type Concept } from '../data/concepts';

export async function getConcepts(): Promise<Concept[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return concepts;
}

export async function getConceptById(id: string): Promise<Concept | undefined> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return concepts.find(c => c.id === id);
}

export async function searchConcepts(query: string): Promise<Concept[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const lowerQuery = query.toLowerCase();
  return concepts.filter(c => 
    c.title.toLowerCase().includes(lowerQuery) || 
    c.summary.toLowerCase().includes(lowerQuery) ||
    c.category.toLowerCase().includes(lowerQuery)
  );
}