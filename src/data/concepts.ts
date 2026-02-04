export interface Concept {
  id: string;
  title: string;
  category: string;
  summary: string;
  explanation: string;
  example: string;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const concepts: Concept[] = [
  {
    id: 'photosynthesis',
    title: 'Photosynthesis',
    category: 'Science',
    summary: 'How plants make their own food using sunlight.',
    explanation: 'Imagine plants are like tiny chefs. They take sunlight, water from the ground, and a gas called carbon dioxide from the air. Inside their leaves, they mix these ingredients together to make a type of sugar that helps them grow. While they are cooking, they also release oxygen, which is the air we breathe!',
    example: 'Think of a solar-powered toy car. The sun gives it energy to move. A plant is like that car, but instead of moving, it uses the sun\'s energy to build its own body.',
    icon: 'Leaf',
    difficulty: 'Easy'
  },
  {
    id: 'gravity',
    title: 'Gravity',
    category: 'Physics',
    summary: 'The invisible force that pulls objects toward each other.',
    explanation: 'Gravity is like an invisible magnet that every object has. The bigger the object, the stronger its pull. Because the Earth is so huge, it pulls everything toward its center. This is why things fall down when you drop them and why we don\'t float away into space!',
    example: 'If you drop a ball, it falls to the ground. That\'s gravity pulling it. If you were on the Moon, which is smaller than Earth, you could jump much higher because the Moon\'s gravity is weaker.',
    icon: 'Globe',
    difficulty: 'Easy'
  },
  {
    id: 'fractions',
    title: 'Fractions',
    category: 'Math',
    summary: 'A way to describe parts of a whole thing.',
    explanation: 'Fractions are just a way of saying "I have some pieces of something, but not the whole thing." A fraction has two numbers: the bottom number (denominator) tells you how many equal pieces the whole thing was cut into, and the top number (numerator) tells you how many of those pieces you actually have.',
    example: 'Imagine a pizza cut into 8 slices. If you eat 3 slices, you have eaten 3/8 of the pizza. The "8" is the total slices, and the "3" is what you ate.',
    icon: 'Divide',
    difficulty: 'Easy'
  },
  {
    id: 'water-cycle',
    title: 'The Water Cycle',
    category: 'Science',
    summary: 'The journey water takes as it moves from the ground to the sky and back.',
    explanation: 'Water is always moving! The sun heats up water in oceans and lakes, turning it into invisible gas (evaporation). This gas rises, cools down, and turns into clouds (condensation). When the clouds get too heavy, the water falls back down as rain or snow (precipitation). Then it starts all over again!',
    example: 'After a rainstorm, you might see a puddle on the sidewalk. A few hours later, the puddle is gone. The sun turned that water into gas, starting its journey back to the clouds.',
    icon: 'CloudRain',
    difficulty: 'Easy'
  },
  {
    id: 'democracy',
    title: 'Democracy',
    category: 'Social Studies',
    summary: 'A system where people choose their leaders by voting.',
    explanation: 'Democracy comes from Greek words meaning "rule by the people." Instead of one person making all the rules (like a king), everyone gets a say. People vote for representatives who they think will make the best decisions for the whole community. It\'s like a giant team where everyone helps decide the game plan.',
    example: 'If your class is deciding which movie to watch and everyone votes, and the movie with the most votes wins—that is a small version of democracy in action!',
    icon: 'Users',
    difficulty: 'Medium'
  },
  {
    id: 'atoms',
    title: 'Atoms',
    category: 'Science',
    summary: 'The tiny building blocks that make up everything in the universe.',
    explanation: 'Everything you see—your desk, your dog, even you—is made of billions of tiny particles called atoms. They are so small you can\'t see them even with a regular microscope. Atoms are made of even smaller parts called protons, neutrons, and electrons. Different types of atoms make up different elements, like oxygen or gold.',
    example: 'Think of LEGO bricks. You can use different types of bricks to build a castle, a car, or a plane. Atoms are like nature\'s LEGO bricks!',
    icon: 'Atom',
    difficulty: 'Medium'
  },
  {
    id: 'metaphor',
    title: 'Metaphor',
    category: 'English',
    summary: 'Comparing two things by saying one thing IS the other.',
    explanation: 'A metaphor is a shortcut for your brain. Instead of saying "He is very brave like a lion," you just say "He is a lion." It helps the reader understand a feeling or a trait by connecting it to something they already know well. It\'s not literally true, but it paints a strong picture in your mind.',
    example: '"The snow was a white blanket." The snow isn\'t actually a blanket you sleep with, but it covers the ground in the same soft, warm-looking way.',
    icon: 'BookOpen',
    difficulty: 'Medium'
  },
  {
    id: 'ecosystem',
    title: 'Ecosystem',
    category: 'Science',
    summary: 'A community of living things and their environment working together.',
    explanation: 'An ecosystem is like a big, busy neighborhood where everyone has a job. Plants, animals, insects, and even the soil and weather all depend on each other. If one part changes, it affects everyone else. For example, if there are no bees, flowers can\'t grow, and if there are no flowers, some animals won\'t have food.',
    example: 'A small pond is an ecosystem. The fish eat the bugs, the frogs sit on the lily pads, and the plants get energy from the sun and nutrients from the water. They all need each other to stay healthy.',
    icon: 'Trees',
    difficulty: 'Medium'
  }
];