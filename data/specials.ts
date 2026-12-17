
export type ComedySpecial = {
  id: number;
  slug: string;
  title: string;
  hindiTitle: string;
  subtitle: string;
  description: string;
  category: string;
  duration: string;
  emoji: string;
  gradient: string;
  video: string;
  featured: boolean;
  highlights: string[];
};

export const specials: ComedySpecial[] = [
  {
    id: 1,
    slug: "desi-family-drama",
    title: "Desi Family Drama",
    hindiTitle: "देसी परिवार का ड्रामा",
    subtitle: "Every Family Has a Comedy Story",
    description:
      "A hilarious journey through Indian family traditions, unexpected relatives, emotional drama and everyday conversations that become unforgettable punchlines.",
    category: "Family Comedy",
    duration: "15 min",
    emoji: "😂",
    gradient: "from-red-950 via-orange-950 to-black",
    video: "/videos/specials/desi-family-drama.mp4",
    featured: true,
    highlights: [
      "Indian family conversations",
      "Relatives and their endless questions",
      "Parents versus modern technology",
      "Unexpected family gatherings",
      "Relatable desi punchlines",
    ],
  },
  {
    id: 2,
    slug: "corporate-circus",
    title: "Corporate Circus",
    hindiTitle: "ऑफिस का सर्कस",
    subtitle: "Meetings, Managers and Madness",
    description:
      "An entertaining comedy special exploring corporate culture, office meetings, deadlines, managers and the everyday struggles of working professionals.",
    category: "Office Comedy",
    duration: "20 min",
    emoji: "💼",
    gradient: "from-blue-950 via-slate-950 to-black",
    video: "/videos/specials/corporate-circus.mp4",
    featured: false,
    highlights: [
      "Monday morning struggles",
      "Never-ending office meetings",
      "Managers and deadlines",
      "Salary versus expenses",
      "Corporate office culture",
    ],
  },
  {
    id: 3,
    slug: "middle-class-mirchi",
    title: "Middle Class Mirchi",
    hindiTitle: "मिडिल क्लास मिर्ची",
    subtitle: "Big Dreams, Limited Budget",
    description:
      "A celebration of Indian middle-class life, budget planning, shopping discounts, household conversations and the incredible art of desi jugaad.",
    category: "Observational Comedy",
    duration: "18 min",
    emoji: "🌶️",
    gradient: "from-amber-950 via-red-950 to-black",
    video: "/videos/specials/middle-class-mirchi.mp4",
    featured: false,
    highlights: [
      "Middle-class habits",
      "Shopping and bargaining",
      "Monthly budget planning",
      "Desi jugaad",
      "Everyday Indian experiences",
    ],
  },
  {
    id: 4,
    slug: "relationship-ka-logic",
    title: "Relationship Ka Logic",
    hindiTitle: "रिश्तों का लॉजिक",
    subtitle: "Understanding the Unpredictable",
    description:
      "A light-hearted observational comedy special about communication, misunderstandings, friendship and the funny expectations people bring into relationships.",
    category: "Relationship Comedy",
    duration: "16 min",
    emoji: "🤣",
    gradient: "from-pink-950 via-rose-950 to-black",
    video: "/videos/specials/relationship-ka-logic.mp4",
    featured: false,
    highlights: [
      "Communication misunderstandings",
      "Funny expectations",
      "Friendship conversations",
      "Everyday relationship humour",
      "Unexpected situations",
    ],
  },
  {
    id: 5,
    slug: "digital-duniya",
    title: "Digital Duniya",
    hindiTitle: "डिजिटल दुनिया",
    subtitle: "Connected Everywhere, Confused Everywhere",
    description:
      "A comedy special exploring smartphones, online shopping, technology, digital habits and the hilarious contradictions of modern life.",
    category: "Social Satire",
    duration: "22 min",
    emoji: "📱",
    gradient: "from-purple-950 via-indigo-950 to-black",
    video: "/videos/specials/digital-duniya.mp4",
    featured: false,
    highlights: [
      "Smartphone habits",
      "Online shopping adventures",
      "Technology versus common sense",
      "Digital misunderstandings",
      "Modern lifestyle satire",
    ],
  },
  {
    id: 6,
    slug: "shaadi-ka-syllabus",
    title: "Shaadi Ka Syllabus",
    hindiTitle: "शादी का सिलेबस",
    subtitle: "Indian Weddings Are a Full-Time Comedy",
    description:
      "An unforgettable journey through Indian wedding traditions, enthusiastic relatives, dance rehearsals, food counters and family celebrations.",
    category: "Desi Comedy",
    duration: "25 min",
    emoji: "🎉",
    gradient: "from-orange-950 via-yellow-950 to-black",
    video: "/videos/specials/shaadi-ka-syllabus.mp4",
    featured: false,
    highlights: [
      "Indian wedding preparations",
      "Dance rehearsals",
      "Wedding food adventures",
      "Relatives and their opinions",
      "Traditional celebrations",
    ],
  },
];

export function getSpecialBySlug(slug: string) {
  return specials.find(
    (special) => special.slug === slug
  );
}

export function getFeaturedSpecial() {
  return (
    specials.find((special) => special.featured) ??
    specials[0]
  );
}

export function getRelatedSpecials(
  slug: string,
  limit = 3
) {
  return specials
    .filter((special) => special.slug !== slug)
    .slice(0, limit);
}
