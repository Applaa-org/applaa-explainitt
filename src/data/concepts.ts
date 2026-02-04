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
  // PHYSICS & SPACE
  {
    id: 'speed-of-sound',
    title: 'Speed of Sound',
    category: 'Physics',
    summary: 'How fast sound vibrations travel through the air.',
    explanation: 'Sound is a vibration that travels through things like air, water, or even wood. The speed of sound is about 343 meters per second in the air. It\'s fast, but much slower than light! This is why you see lightning before you hear the thunder. Sound travels even faster through water and fastest through solid objects like metal because the atoms are packed closer together, making it easier for the vibration to pass along.',
    example: 'If you stand far away from a friend and they clap their hands, you will see the clap a tiny bit before you hear the "pop" sound. That\'s because the sound is taking time to travel through the air to your ears.',
    icon: 'Volume2',
    difficulty: 'Medium'
  },
  {
    id: 'frequency',
    title: 'Frequency',
    category: 'Physics',
    summary: 'How many times a wave repeats in one second.',
    explanation: 'Frequency is like the "speed of a wiggle." If a wave wiggles up and down very fast, it has a high frequency. If it wiggles slowly, it has a low frequency. In sound, high frequency sounds like a squeaky mouse (high pitch), and low frequency sounds like a deep drum (low pitch). It is measured in units called Hertz (Hz).',
    example: 'Think of a hummingbird\'s wings. They flap so fast (high frequency) that they make a humming sound. A large bird like an eagle flaps its wings slowly (low frequency), so you don\'t hear a hum.',
    icon: 'Activity',
    difficulty: 'Medium'
  },
  {
    id: 'space',
    title: 'Space',
    category: 'Astronomy',
    summary: 'The vast, mostly empty area outside Earth\'s atmosphere.',
    explanation: 'Space is the giant "room" that holds everything in the universe—stars, planets, galaxies, and even us! It is mostly a vacuum, which means there is no air to breathe and no sound can travel. It is so big that we measure distances in "light-years," which is how far light travels in a whole year.',
    example: 'Imagine a giant, dark ocean with no water. The stars and planets are like tiny islands floating in that ocean, very far apart from each other.',
    icon: 'Telescope',
    difficulty: 'Medium'
  },
  {
    id: 'planets',
    title: 'Planets',
    category: 'Astronomy',
    summary: 'Large, round objects that orbit a star like our Sun.',
    explanation: 'Planets are giant balls of rock or gas that travel in circles (orbits) around a star. To be a planet, an object must be big enough for gravity to pull it into a round shape and it must have cleared its path of other big objects. In our solar system, we have 8 planets, ranging from tiny Mercury to giant Jupiter.',
    example: 'Think of the Sun as a campfire and the planets as people sitting in circles around it. Some are close and hot (like Mercury), while others are far away and cold (like Neptune).',
    icon: 'Orbit',
    difficulty: 'Easy'
  },

  // MATTER & CHEMISTRY
  {
    id: 'matter',
    title: 'Matter',
    category: 'Chemistry',
    summary: 'Anything that takes up space and has weight.',
    explanation: 'Matter is the "stuff" that everything is made of. If you can touch it, see it, or even smell it, it\'s probably matter! Matter is made of tiny particles called atoms. Even though some matter (like air) is hard to see, it still takes up space and has weight.',
    example: 'A heavy bowling ball is made of a lot of matter packed tightly together. A balloon is filled with air, which is also matter, just spread out much thinner.',
    icon: 'Box',
    difficulty: 'Easy'
  },
  {
    id: 'states-of-matter',
    title: 'States of Matter',
    category: 'Chemistry',
    summary: 'The different forms matter can take: Solid, Liquid, and Gas.',
    explanation: 'Matter can change its "look" depending on how much energy (heat) it has. Solids have a fixed shape (like a rock). Liquids flow and take the shape of their container (like water). Gases spread out to fill any space they are in (like steam). There is even a fourth state called Plasma, which is found in stars!',
    example: 'Think of an ice cube. When it\'s frozen, it\'s a Solid. When it melts, it becomes a Liquid (water). When you boil it, it turns into a Gas (steam). It\'s all the same stuff, just in different states!',
    icon: 'Thermometer',
    difficulty: 'Easy'
  },

  // BIOLOGY
  {
    id: 'ecosystems',
    title: 'Ecosystems',
    category: 'Biology',
    summary: 'A community of living things and their environment working together.',
    explanation: 'An ecosystem is like a giant neighborhood where plants, animals, and even tiny bacteria live together and help each other survive. They also use non-living things like sunlight, water, and soil. Everything in an ecosystem is connected—if one part changes, it affects everyone else.',
    example: 'In a forest ecosystem, the trees provide homes for birds, the birds eat insects, and the insects help break down old leaves to make the soil healthy for the trees to grow.',
    icon: 'Trees',
    difficulty: 'Medium'
  },
  {
    id: 'nervous-system',
    title: 'Nervous System',
    category: 'Biology',
    summary: 'The body\'s communication network that sends messages to and from the brain.',
    explanation: 'The nervous system is like the high-speed internet of your body. It includes your brain, spinal cord, and billions of nerves. It tells your muscles to move, lets you feel pain, and helps you think. It works so fast that you don\'t even have to think about most of the messages it sends!',
    example: 'If you touch a hot stove, your nerves send a "HOT!" message to your brain instantly. Your brain then sends a message back to your hand saying "MOVE NOW!" before you even realize what happened.',
    icon: 'Zap',
    difficulty: 'Hard'
  },

  // MATH
  {
    id: 'area',
    title: 'Area',
    category: 'Math',
    summary: 'The amount of space inside a flat shape.',
    explanation: 'Area is a way to measure how much "surface" a shape covers. We measure it in square units (like square inches or square meters). To find the area of a rectangle, you just multiply the length by the width.',
    example: 'If you want to buy a rug for your room, you need to know the area of the floor so you know how big the rug should be.',
    icon: 'Square',
    difficulty: 'Easy'
  },
  {
    id: 'perimeter',
    title: 'Perimeter',
    category: 'Math',
    summary: 'The total distance around the outside of a shape.',
    explanation: 'Perimeter is like the "fence" around a shape. To find it, you just add up the lengths of all the sides. While area tells you how much space is *inside*, perimeter tells you how long the *edge* is.',
    example: 'If you are building a fence for a garden, the length of the fence you need is the perimeter of the garden.',
    icon: 'Maximize',
    difficulty: 'Easy'
  },
  {
    id: 'trigonometry',
    title: 'Trigonometry',
    category: 'Math',
    summary: 'The study of how the sides and angles of triangles relate to each other.',
    explanation: 'Trigonometry (or "Trig") is a special kind of math that uses triangles to solve problems. It uses rules like Sine, Cosine, and Tangent to figure out how long a side is if you know the angle, or what the angle is if you know the sides. It\'s used in everything from building bridges to navigating ships.',
    example: 'Imagine you want to know how tall a tree is, but you can\'t climb it. If you know how long its shadow is and the angle of the sun, you can use trigonometry to calculate the height exactly!',
    icon: 'Triangle',
    difficulty: 'Hard'
  },
  {
    id: 'algebra',
    title: 'Algebra',
    category: 'Math',
    summary: 'A type of math where letters are used to represent unknown numbers.',
    explanation: 'Algebra is like a math puzzle. Instead of just adding numbers, we use letters (like "x" or "y") to stand for a number we don\'t know yet. The goal is to follow rules to "solve for x" and find out what that mystery number is.',
    example: 'If you have a mystery box and you know that "Box + 5 = 12", you can use algebra to figure out that the box must have 7 inside. In algebra, we would write that as "x + 5 = 12".',
    icon: 'Variable',
    difficulty: 'Medium'
  }
];