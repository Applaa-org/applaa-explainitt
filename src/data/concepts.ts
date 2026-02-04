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
  // SCIENCE & BIOLOGY
  {
    id: 'photosynthesis',
    title: 'Photosynthesis',
    category: 'Biology',
    summary: 'How plants make their own food using sunlight.',
    explanation: 'Imagine plants are like tiny chefs. They take sunlight, water from the ground, and a gas called carbon dioxide from the air. Inside their leaves, they mix these ingredients together to make a type of sugar that helps them grow. While they are cooking, they also release oxygen, which is the air we breathe!',
    example: 'Think of a solar-powered toy car. The sun gives it energy to move. A plant is like that car, but instead of moving, it uses the sun\'s energy to build its own body.',
    icon: 'Leaf',
    difficulty: 'Easy'
  },
  {
    id: 'cells',
    title: 'Cells',
    category: 'Biology',
    summary: 'The tiny "rooms" that make up every living thing.',
    explanation: 'Cells are the basic building blocks of life. Every living thing, from a giant whale to a tiny blade of grass, is made of cells. Some creatures are just one single cell, while humans have trillions! Inside each cell are even smaller parts called organelles that do specific jobs, like making energy or cleaning up waste.',
    example: 'Think of a house made of bricks. Each brick is like a cell. On its own, it\'s small, but when you put millions of them together in the right way, you get a whole building!',
    icon: 'Microscope',
    difficulty: 'Medium'
  },
  {
    id: 'dna',
    title: 'DNA',
    category: 'Biology',
    summary: 'The instruction manual for your body.',
    explanation: 'DNA is a long, spiraling molecule found inside your cells. It contains a special code that tells your body how to grow and function. It decides things like your eye color, how tall you\'ll be, and even if you can roll your tongue! It\'s like a giant recipe book that makes you, YOU.',
    example: 'Imagine a set of blueprints for a LEGO castle. The blueprints tell you exactly where every piece goes so the castle looks right. DNA is the blueprint for your entire body.',
    icon: 'Dna',
    difficulty: 'Hard'
  },

  // PHYSICS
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
    id: 'light',
    title: 'Light',
    category: 'Physics',
    summary: 'A form of energy that lets us see the world.',
    explanation: 'Light is made of tiny packets of energy called photons. It travels in straight lines until it hits something. When light bounces off an object and enters your eyes, your brain turns that signal into a picture. Without light, everything would be pitch black because there would be nothing for your eyes to "catch"!',
    example: 'Think of a flashlight in a dark room. You can see the beam of light traveling straight. When it hits a wall, the light bounces back to your eyes, and you see the wall.',
    icon: 'Sun',
    difficulty: 'Easy'
  },
  {
    id: 'speed-of-light',
    title: 'Speed of Light',
    category: 'Physics',
    summary: 'The fastest speed anything in the universe can travel.',
    explanation: 'The speed of light is the ultimate speed limit. It travels at about 300,000 kilometers per second! That is so fast that light could travel around the entire Earth seven times in just one second. Because it\'s so fast, we usually don\'t notice the time it takes for light to reach us from a lamp across the room.',
    example: 'The Sun is very far away. Even though light is incredibly fast, it still takes about 8 minutes for sunlight to reach Earth. So, when you look at the Sun, you are actually seeing what it looked like 8 minutes ago!',
    icon: 'Zap',
    difficulty: 'Hard'
  },

  // CHEMISTRY
  {
    id: 'periodic-table',
    title: 'Periodic Table',
    category: 'Chemistry',
    summary: 'A map of all the different types of atoms in the universe.',
    explanation: 'The Periodic Table is like a giant library for elements. Each element is a different kind of atom, like Oxygen, Gold, or Iron. The table organizes them by how heavy they are and how they behave. Elements in the same column usually act like "cousins" and have similar personalities!',
    example: 'Think of a grocery store. All the fruits are in one section, and all the vegetables are in another. The Periodic Table does the same thing for the building blocks of the universe.',
    icon: 'Table',
    difficulty: 'Medium'
  },
  {
    id: 'molecules',
    title: 'Molecules',
    category: 'Chemistry',
    summary: 'Groups of atoms stuck together.',
    explanation: 'Atoms are like single LEGO bricks, but molecules are what you get when you snap those bricks together. When two or more atoms join up, they form a molecule. These molecules can be simple (like two oxygen atoms) or very complex (like the ones in your food).',
    example: 'Water is a molecule! It is made of two Hydrogen atoms and one Oxygen atom stuck together. We call it H2O.',
    icon: 'Component',
    difficulty: 'Easy'
  },

  // MATH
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
    id: 'fractions',
    title: 'Fractions',
    category: 'Math',
    summary: 'A way to describe parts of a whole thing.',
    explanation: 'Fractions are just a way of saying "I have some pieces of something, but not the whole thing." A fraction has two numbers: the bottom number (denominator) tells you how many equal pieces the whole thing was cut into, and the top number (numerator) tells you how many of those pieces you actually have.',
    example: 'Imagine a pizza cut into 8 slices. If you eat 3 slices, you have eaten 3/8 of the pizza. The "8" is the total slices, and the "3" is what you ate.',
    icon: 'Divide',
    difficulty: 'Easy'
  },

  // HISTORY & SOCIAL STUDIES
  {
    id: 'ancient-egypt',
    title: 'Ancient Egypt',
    category: 'History',
    summary: 'A powerful civilization that lived along the Nile River thousands of years ago.',
    explanation: 'Ancient Egypt was famous for its giant pyramids, mysterious mummies, and a special kind of picture-writing called hieroglyphics. They lived in the desert but became very successful because the Nile River flooded every year, leaving behind rich soil for farming. They were ruled by kings called Pharaohs.',
    example: 'The Great Pyramid of Giza is so big it was the tallest building in the world for over 3,000 years! It was built as a tomb for a Pharaoh.',
    icon: 'Pyramid',
    difficulty: 'Medium'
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
  }
];