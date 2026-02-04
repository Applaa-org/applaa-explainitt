export interface Concept {
  id: string;
  title: string;
  category: string;
  summary: string;
  explanation: string;
  example: string;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  isGenerated?: boolean;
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
    id: 'decimals',
    title: 'Decimals',
    category: 'Math',
    summary: 'Numbers that represent parts of a whole, using a dot.',
    explanation: 'Decimals are like a secret code for parts of a number. The dot (decimal point) is like a fence. Everything to the left of the fence is a whole number (like 1, 2, 3). Everything to the right of the fence is a tiny piece of a number. It\'s a way to be very precise when a whole number isn\'t enough.',
    example: 'Think of money! $1.50 means you have one whole dollar and 50 cents (which is half of another dollar). The ".50" tells you exactly how much of that next dollar you have.',
    icon: 'Hash',
    difficulty: 'Easy'
  },
  {
    id: 'acceleration',
    title: 'Acceleration',
    category: 'Physics',
    summary: 'How quickly something changes its speed or direction.',
    explanation: 'Acceleration isn\'t just going fast; it\'s the act of *changing* how fast you are going. If you are standing still and start running, you are accelerating. If you are running and slow down to a walk, that\'s also a type of acceleration (sometimes called deceleration). Even turning a corner on your bike is acceleration because you changed direction!',
    example: 'Imagine you are on a slide. At the very top, you aren\'t moving. As soon as you push off, you start going faster and faster until you hit the bottom. That "getting faster" part is acceleration.',
    icon: 'Zap',
    difficulty: 'Medium'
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
  }
];