import { concepts, type Concept } from '../data/concepts';

// A "Knowledge Base" for the dynamic generator to provide accurate info for common topics
const KNOWLEDGE_BASE: Record<string, Partial<Concept>> = {
  'electricity': {
    category: 'Physics',
    summary: 'The flow of tiny charged particles called electrons.',
    explanation: 'Electricity is the energy created by electrons moving through a conductor, like a copper wire. Think of it like water flowing through a pipe. When you flip a switch, you are opening the "valve" that lets the electrons flow to your lightbulb or computer.',
    example: 'Static electricity is when electrons jump all at once—like when you rub your feet on a carpet and then touch a doorknob and get a tiny "zap"!',
    icon: 'Zap'
  },
  'magnetism': {
    category: 'Physics',
    summary: 'An invisible force that pulls or pushes certain metals.',
    explanation: 'Magnetism is a force caused by the motion of electric charges. Every magnet has a North and South pole. Like poles (North and North) push each other away, while opposite poles (North and South) pull together. The Earth itself is a giant magnet!',
    example: 'A compass needle is a tiny magnet that always points North because it is being pulled by the Earth\'s magnetic field.',
    icon: 'Magnet'
  },
  'evolution': {
    category: 'Biology',
    summary: 'How living things change over a very long time.',
    explanation: 'Evolution is the process where groups of living things change over many generations. It happens because individuals with traits that help them survive (like faster legs or better camouflage) are more likely to have babies and pass those traits on. Over millions of years, these small changes add up to big differences.',
    example: 'Think of giraffes. Long ago, giraffes had shorter necks. The ones with slightly longer necks could reach more leaves and stay healthy, so they had more babies. Eventually, all giraffes had long necks!',
    icon: 'Dna'
  },
  'volcanoes': {
    category: 'Earth Science',
    summary: 'Openings in the Earth\'s crust where hot rock and gas escape.',
    explanation: 'A volcano is like a chimney for the Earth. Deep underground, it is so hot that rock melts into a liquid called magma. When pressure builds up, the magma is pushed out through a volcano. Once it hits the surface, we call it lava.',
    example: 'Think of a bottle of soda. If you shake it up, pressure builds. When you open the cap, the soda bursts out. A volcano eruption is very similar!',
    icon: 'Flame'
  },
  'black-holes': {
    category: 'Astronomy',
    summary: 'Places in space where gravity is so strong that even light cannot escape.',
    explanation: 'A black hole is an area where a huge amount of matter is squeezed into a tiny space. This creates gravity so powerful that it acts like a cosmic vacuum cleaner. Once anything gets too close, it can never get out—not even light, which is why they look black.',
    example: 'Imagine a bottomless pit in space. If you throw a flashlight in, the light can\'t shine back out because the pit is pulling it down too hard.',
    icon: 'Circle'
  }
};

export async function getConcepts(): Promise<Concept[]> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return concepts;
}

export async function getConceptById(id: string): Promise<Concept | undefined> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const staticConcept = concepts.find(c => c.id === id);
  if (staticConcept) return staticConcept;

  const topicKey = id.toLowerCase().replace(/-/g, ' ');
  const topicName = id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  
  // Check our extended knowledge base first
  const kbEntry = KNOWLEDGE_BASE[topicKey];
  if (kbEntry) {
    return {
      id: id,
      title: topicName,
      category: kbEntry.category || 'General Knowledge',
      summary: kbEntry.summary || '',
      explanation: kbEntry.explanation || '',
      example: kbEntry.example || '',
      icon: kbEntry.icon || 'Sparkles',
      difficulty: 'Medium',
      isGenerated: true
    };
  }

  // If not in KB, generate a more sophisticated "smart" response
  return {
    id: id,
    title: topicName,
    category: 'General Knowledge',
    summary: `A simplified look at the core principles of ${topicName}.`,
    explanation: `${topicName} is a concept that describes how specific parts of our world interact. In simple terms, it involves the way energy or information moves from one point to another to create a specific result. Whether it's a physical force, a biological process, or a historical event, ${topicName} follows a set of rules that help us predict what will happen next. By understanding these basic rules, we can see how ${topicName} fits into the bigger picture of how the universe works.`,
    example: `Think of ${topicName} like a game of dominoes. One action leads to another in a predictable way. Once you understand why the first domino falls, you can understand the whole chain reaction of ${topicName}!`,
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