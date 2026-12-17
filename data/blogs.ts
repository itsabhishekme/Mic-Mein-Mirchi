
export type BlogSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: string;
  emoji: string;
  gradient: string;
  featured?: boolean;
  tags: string[];
  sections: BlogSection[];
  quote: string;
  conclusion: string;
};

export const blogCategories = [
  "All Articles",
  "Stand-Up Comedy",
  "Desi Humour",
  "Daily Life",
  "Office Comedy",
  "Family Comedy",
  "Social Satire",
  "Behind the Scenes",
];

export const blogs: BlogPost[] = [
  {
    id: 1,
    slug: "everyday-life-is-a-comedy-show",
    title: "Everyday Life Is a Comedy Show",
    subtitle: "Finding extraordinary humour in ordinary moments",
    description:
      "Life is full of unexpected situations. Discover how everyday experiences become unforgettable comedy punchlines.",
    category: "Stand-Up Comedy",
    author: "Abhishek Shrivastava",
    publishedAt: "December 17, 2026",
    readingTime: "3 min read",
    emoji: "🎙️",
    gradient: "from-red-950 via-orange-950 to-neutral-950",
    featured: true,
    tags: ["Comedy", "Observational Humour", "Everyday Life"],
    sections: [
      {
        id: "comedy-around-us",
        heading: "Comedy Is Everywhere",
        paragraphs: [
          "Comedy does not always begin on a stage. Sometimes it begins in a kitchen, an office meeting, a crowded bus or an unexpected family conversation.",
          "The most relatable jokes often come from situations that everyone experiences but rarely talks about.",
        ],
      },
      {
        id: "ordinary-moments",
        heading: "Ordinary Moments, Extraordinary Punchlines",
        paragraphs: [
          "Imagine waking up early to become productive and spending the next thirty minutes deciding whether to leave your blanket.",
          "Life constantly provides material. A comedian simply learns to observe it from a different perspective.",
        ],
      },
      {
        id: "observation",
        heading: "The Art of Observation",
        paragraphs: [
          "Observational comedy is about noticing small details, unexpected contradictions and amusing human habits.",
          "The goal is not necessarily to make fun of people. It is to help people recognize the humour in shared experiences.",
        ],
      },
      {
        id: "laughter",
        heading: "Why Laughter Matters",
        paragraphs: [
          "Laughter can make difficult days feel lighter and ordinary conversations more memorable.",
          "A well-crafted punchline reminds us that we sometimes share more experiences than we realize.",
        ],
      },
    ],
    quote:
      "ज़िंदगी ने दिए Problems, हमने बना दिए Punchlines!",
    conclusion:
      "Everyday life is an unscripted comedy show. Sometimes all we need is a different perspective to discover its funniest moments.",
  },
  {
    id: 2,
    slug: "indian-relatives-unlimited-questions",
    title: "Indian Relatives: Unlimited Questions",
    subtitle: "The unofficial interview panel of every Indian family",
    description:
      "From career questions to unsolicited advice, Indian family gatherings are a comedy special of their own.",
    category: "Family Comedy",
    author: "Abhishek Shrivastava",
    publishedAt: "December 16, 2026",
    readingTime: "2 min read",
    emoji: "😂",
    gradient: "from-orange-950 via-red-950 to-black",
    tags: ["Family", "Relatives", "Indian Comedy"],
    sections: [
      {
        id: "family-interview",
        heading: "The Family Interview",
        paragraphs: [
          "An Indian family gathering sometimes feels like an interview where nobody knows the job description.",
          "The questions begin with studies and somehow end with your entire future plan.",
        ],
      },
      {
        id: "free-advice",
        heading: "The Free Advice Department",
        paragraphs: [
          "Every family has someone who specializes in providing advice without waiting for a question.",
          "The funniest part is how confidently different relatives recommend completely opposite solutions.",
        ],
      },
      {
        id: "family-love",
        heading: "Finding Humour With Kindness",
        paragraphs: [
          "Family comedy works best when it highlights familiar habits without humiliating anyone.",
          "Shared laughter can turn awkward conversations into memorable family stories.",
        ],
      },
    ],
    quote:
      "रिश्तेदारों के पास सवाल Unlimited हैं, जवाब देने की Battery Limited है!",
    conclusion:
      "Indian family gatherings are unpredictable, energetic and often unintentionally hilarious.",
  },
  {
    id: 3,
    slug: "office-meetings-work-less-drama-more",
    title: "Office Meetings: Work Less, Drama More",
    subtitle: "The hilarious reality of corporate conversations",
    description:
      "Explore the funny side of meetings, deadlines, presentations and corporate culture.",
    category: "Office Comedy",
    author: "Abhishek Shrivastava",
    publishedAt: "December 15, 2026",
    readingTime: "2 min read",
    emoji: "💼",
    gradient: "from-blue-950 via-neutral-900 to-black",
    tags: ["Office", "Corporate Life", "Meetings"],
    sections: [
      {
        id: "meeting-culture",
        heading: "The Meeting About Another Meeting",
        paragraphs: [
          "Sometimes a meeting ends with the decision to schedule another meeting.",
          "Corporate language has an impressive ability to make simple conversations sound like international negotiations.",
        ],
      },
      {
        id: "deadline-drama",
        heading: "Deadline Drama",
        paragraphs: [
          "The deadline is approaching, the presentation is incomplete and someone has just suggested changing the entire design.",
          "These familiar situations create excellent material for workplace comedy.",
        ],
      },
      {
        id: "corporate-humour",
        heading: "The Power of Workplace Humour",
        paragraphs: [
          "Respectful humour can help colleagues connect and make routine work more enjoyable.",
          "The best office jokes focus on shared situations rather than targeting individual employees.",
        ],
      },
    ],
    quote:
      "Office Meeting: काम कम, Discussion ज़्यादा!",
    conclusion:
      "Corporate life is filled with unexpected comedy. Sometimes the funniest punchlines are already written in the meeting agenda.",
  },
  {
    id: 4,
    slug: "online-shopping-saving-or-spending",
    title: "Online Shopping: Saving or Spending?",
    subtitle: "The comedy behind discounts and shopping carts",
    description:
      "When saving money becomes the biggest reason for spending more money.",
    category: "Daily Life",
    author: "Abhishek Shrivastava",
    publishedAt: "December 14, 2026",
    readingTime: "2 min read",
    emoji: "🛒",
    gradient: "from-yellow-950 via-orange-950 to-black",
    tags: ["Shopping", "Daily Life", "Desi Humour"],
    sections: [
      {
        id: "discount",
        heading: "The Great Discount Illusion",
        paragraphs: [
          "We open a shopping app to purchase one necessary item and discover seventeen things we never knew we needed.",
          "A discount sometimes feels like an achievement even when the shopping cart becomes more expensive.",
        ],
      },
      {
        id: "cart",
        heading: "The Never-Ending Shopping Cart",
        paragraphs: [
          "Adding one more item to qualify for free delivery is a familiar shopping adventure.",
          "The comedy lies in the difference between our original plan and our final shopping cart.",
        ],
      },
      {
        id: "shopping-humour",
        heading: "Laughing at Our Shopping Habits",
        paragraphs: [
          "Observing our own habits can create relatable and light-hearted comedy.",
          "Sometimes the funniest person in a shopping story is ourselves.",
        ],
      },
    ],
    quote:
      "बचत करने गए थे, पूरा Budget खर्च करके वापस आए!",
    conclusion:
      "Online shopping is a modern comedy of choices, discounts and unexpected discoveries.",
  },
  {
    id: 5,
    slug: "the-art-of-desi-jugaad",
    title: "The Art of Desi Jugaad",
    subtitle: "Creative solutions with an unexpected twist",
    description:
      "Discover the humour and creativity behind everyday Indian improvisation.",
    category: "Desi Humour",
    author: "Abhishek Shrivastava",
    publishedAt: "December 13, 2026",
    readingTime: "2 min read",
    emoji: "😎",
    gradient: "from-emerald-950 via-neutral-900 to-black",
    tags: ["Desi", "Creativity", "Jugaad"],
    sections: [
      {
        id: "innovation",
        heading: "Everyday Innovation",
        paragraphs: [
          "Desi jugaad represents a creative approach to ordinary problems.",
          "From repurposing old containers to inventing unusual ways of organizing a room, everyday creativity often produces unexpected humour.",
        ],
      },
      {
        id: "unexpected-solutions",
        heading: "Unexpected Solutions",
        paragraphs: [
          "The amusing part of jugaad is often the explanation behind the solution.",
          "An ordinary household object can suddenly become the centerpiece of an entirely new invention.",
        ],
      },
      {
        id: "creative-comedy",
        heading: "Creativity Meets Comedy",
        paragraphs: [
          "A comedian can transform these small observations into entertaining stories.",
          "Original comedy often starts by asking why something familiar is unexpectedly funny.",
        ],
      },
    ],
    quote:
      "जहाँ सामान्य Ideas खत्म होते हैं, वहाँ देसी Creativity शुरू होती है!",
    conclusion:
      "Desi jugaad is a celebration of creativity, resourcefulness and the humour hidden in everyday life.",
  },
  {
    id: 6,
    slug: "log-kya-kahenge",
    title: "Log Kya Kahenge?",
    subtitle: "The most discussed imaginary audience",
    description:
      "A humorous exploration of social expectations, opinions and the famous Indian question.",
    category: "Social Satire",
    author: "Abhishek Shrivastava",
    publishedAt: "December 12, 2026",
    readingTime: "3 min read",
    emoji: "🤔",
    gradient: "from-purple-950 via-neutral-900 to-black",
    tags: ["Satire", "Society", "Social Expectations"],
    sections: [
      {
        id: "famous-question",
        heading: "The Famous Question",
        paragraphs: [
          "Log kya kahenge is a phrase that appears in countless Indian conversations.",
          "The interesting question is how often we actually know what those people are thinking.",
        ],
      },
      {
        id: "expectations",
        heading: "The Comedy of Expectations",
        paragraphs: [
          "Social expectations can sometimes contradict each other in surprisingly funny ways.",
          "People may encourage originality while simultaneously expecting everyone to follow the same path.",
        ],
      },
      {
        id: "satire",
        heading: "Satire With a Purpose",
        paragraphs: [
          "Social satire can highlight contradictions and encourage reflection through humour.",
          "Meaningful comedy asks questions without reducing people to stereotypes.",
        ],
      },
    ],
    quote:
      "लोग क्या कहेंगे? शायद यही कि Punchline अच्छी थी!",
    conclusion:
      "Humour allows us to examine social expectations while remembering that everyone deserves respect and individuality.",
  },
  {
    id: 7,
    slug: "behind-the-microphone",
    title: "Behind the Microphone",
    subtitle: "The creative process behind every punchline",
    description:
      "Explore how comedy ideas become scripts, performances and memorable stories.",
    category: "Behind the Scenes",
    author: "Abhishek Shrivastava",
    publishedAt: "December 11, 2026",
    readingTime: "3 min read",
    emoji: "🎬",
    gradient: "from-rose-950 via-red-950 to-black",
    tags: ["Storytelling", "Writing", "Performance"],
    sections: [
      {
        id: "idea",
        heading: "Every Joke Begins With an Idea",
        paragraphs: [
          "A comedy performance begins long before the microphone is switched on.",
          "Ideas emerge from conversations, observations, experiences and unexpected situations.",
        ],
      },
      {
        id: "writing",
        heading: "Writing the Punchline",
        paragraphs: [
          "Comedy writing involves building expectations and creating a surprising but understandable conclusion.",
          "Editing helps remove unnecessary details and makes the story easier to follow.",
        ],
      },
      {
        id: "performance",
        heading: "Turning Words Into Performance",
        paragraphs: [
          "Timing, pauses, expressions and delivery influence how an audience receives a joke.",
          "Practice helps a performer discover which parts of a story need improvement.",
        ],
      },
    ],
    quote:
      "Behind every great punchline is a story worth observing.",
    conclusion:
      "Comedy combines observation, creativity, storytelling and performance. The microphone is only the beginning.",
  },
  {
    id: 8,
    slug: "why-we-love-stand-up-comedy",
    title: "Why We Love Stand-Up Comedy",
    subtitle: "The connection between storytelling and laughter",
    description:
      "Understand why relatable storytelling and honest observations make stand-up comedy so entertaining.",
    category: "Stand-Up Comedy",
    author: "Abhishek Shrivastava",
    publishedAt: "December 10, 2026",
    readingTime: "3 min read",
    emoji: "🌶️",
    gradient: "from-red-950 via-amber-950 to-black",
    tags: ["Stand-Up", "Storytelling", "Laughter"],
    sections: [
      {
        id: "connection",
        heading: "Comedy Creates Connection",
        paragraphs: [
          "A relatable joke can bring strangers together through a shared experience.",
          "When audiences recognize themselves in a story, the performance becomes more meaningful.",
        ],
      },
      {
        id: "storytelling",
        heading: "The Importance of Storytelling",
        paragraphs: [
          "A great comedy story has a clear setup, an interesting perspective and a memorable payoff.",
          "Humour becomes stronger when audiences understand the situation and care about what happens next.",
        ],
      },
      {
        id: "originality",
        heading: "Finding an Original Voice",
        paragraphs: [
          "Every storyteller has a different way of observing the world.",
          "Developing an original comedic voice requires curiosity, practice and thoughtful experimentation.",
        ],
      },
    ],
    quote:
      "Sach Bhi, Satire Bhi, Mirchi Bhi!",
    conclusion:
      "Stand-up comedy reminds us that ordinary stories can become extraordinary shared experiences through laughter.",
  },
];

export function getAllBlogs(): BlogPost[] {
  return blogs;
}

export function getBlogBySlug(
  slug: string
): BlogPost | undefined {
  return blogs.find((blog) => blog.slug === slug);
}

export function getFeaturedBlog(): BlogPost {
  return blogs.find((blog) => blog.featured) ?? blogs[0];
}

export function getRelatedBlogs(
  slug: string,
  category: string,
  limit = 3
): BlogPost[] {
  const otherBlogs = blogs.filter(
    (blog) => blog.slug !== slug
  );

  const sameCategory = otherBlogs.filter(
    (blog) => blog.category === category
  );

  const differentCategory = otherBlogs.filter(
    (blog) => blog.category !== category
  );

  return [...sameCategory, ...differentCategory].slice(
    0,
    limit
  );
}
