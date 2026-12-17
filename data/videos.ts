
export type ComedyCategory =
  | "Desi Comedy"
  | "Family"
  | "Office"
  | "Relationships"
  | "Daily Life"
  | "Social Satire"
  | "Duet Comedy";

export interface ComedyVideo {
  id: number;
  slug: string;
  title: string;
  hindiTitle: string;
  description: string;
  fullDescription: string;
  category: ComedyCategory;
  duration: string;
  thumbnail: string;
  video: string;
  emoji: string;
  gradient: string;
  publishedAt: string;
  featured?: boolean;
  tags: string[];
}

export const videoCategories = [
  "All Videos",
  "Desi Comedy",
  "Family",
  "Office",
  "Relationships",
  "Daily Life",
  "Social Satire",
  "Duet Comedy",
] as const;

export const videos: ComedyVideo[] = [
  {
    id: 1,
    slug: "office-meeting-ka-asli-sach",
    title: "Office Meeting Ka Asli Sach",
    hindiTitle: "ऑफिस मीटिंग – काम कम, ड्रामा ज़्यादा!",
    description:
      "When a five-minute office meeting becomes a full-length comedy show.",
    fullDescription:
      "Office meetings, unnecessary presentations, confusing instructions and endless discussions. Discover the hilarious side of corporate life through relatable Hindi stand-up comedy. Because sometimes the biggest joke in the office is the meeting itself!",
    category: "Office",
    duration: "5:30",
    thumbnail: "/images/videos/office-meeting.webp",
    video: "/videos/comedy/office-meeting.mp4",
    emoji: "💼",
    gradient: "from-red-950 via-neutral-900 to-black",
    publishedAt: "2026-12-01",
    featured: true,
    tags: [
      "Office Comedy",
      "Corporate Life",
      "Hindi Stand-Up",
      "Meeting Comedy",
    ],
  },
  {
    id: 2,
    slug: "indian-relatives-comedy",
    title: "Indian Relatives Comedy",
    hindiTitle: "भारतीय रिश्तेदारों की अनोखी दुनिया",
    description:
      "Every family gathering comes with unlimited questions and free advice.",
    fullDescription:
      "Indian relatives have a special talent for asking questions nobody wants to answer. From career advice to family gatherings, enjoy a light-hearted comedy performance inspired by everyday Indian family life.",
    category: "Family",
    duration: "6:20",
    thumbnail: "/images/videos/indian-relatives.webp",
    video: "/videos/comedy/indian-relatives.mp4",
    emoji: "😂",
    gradient: "from-orange-950 via-neutral-900 to-black",
    publishedAt: "2026-12-02",
    tags: [
      "Indian Family",
      "Relatives",
      "Desi Comedy",
    ],
  },
  {
    id: 3,
    slug: "online-shopping-comedy",
    title: "Online Shopping Ka Drama",
    hindiTitle: "ऑनलाइन शॉपिंग – बचत के नाम पर बर्बादी!",
    description:
      "Shopping discounts that somehow make your expenses even bigger.",
    fullDescription:
      "Discounts, flash sales, delivery notifications and unexpected shopping bills. This comedy performance explores the funny relationship between online shopping, temptation and the promise of saving money.",
    category: "Daily Life",
    duration: "4:45",
    thumbnail: "/images/videos/online-shopping.webp",
    video: "/videos/comedy/online-shopping.mp4",
    emoji: "🛒",
    gradient: "from-yellow-950 via-neutral-900 to-black",
    publishedAt: "2026-12-03",
    tags: [
      "Online Shopping",
      "Daily Life",
      "Shopping Comedy",
    ],
  },
  {
    id: 4,
    slug: "desi-relationship-comedy",
    title: "Desi Relationship Comedy",
    hindiTitle: "प्यार और तकरार की देसी कहानी",
    description:
      "Funny misunderstandings and everyday conversations with a desi twist.",
    fullDescription:
      "A light-hearted observational comedy performance about communication, misunderstandings and the humorous moments that make everyday relationships entertaining.",
    category: "Relationships",
    duration: "7:15",
    thumbnail: "/images/videos/desi-relationship.webp",
    video: "/videos/comedy/desi-relationship.mp4",
    emoji: "😄",
    gradient: "from-pink-950 via-neutral-900 to-black",
    publishedAt: "2026-12-04",
    tags: [
      "Relationship Comedy",
      "Hindi Comedy",
      "Desi Humour",
    ],
  },
  {
    id: 5,
    slug: "mummy-ka-logic",
    title: "Mummy Ka Logic",
    hindiTitle: "भारतीय मम्मियों का सुपर लॉजिक",
    description:
      "Some questions have answers that only Indian mothers understand.",
    fullDescription:
      "From searching for missing objects to reminding everyone about household responsibilities, Indian mothers have their own unforgettable style. Celebrate those funny and familiar family moments.",
    category: "Family",
    duration: "5:40",
    thumbnail: "/images/videos/mummy-logic.webp",
    video: "/videos/comedy/mummy-logic.mp4",
    emoji: "🤣",
    gradient: "from-purple-950 via-neutral-900 to-black",
    publishedAt: "2026-12-05",
    tags: ["Family Comedy", "Indian Mothers", "Desi"],
  },
  {
    id: 6,
    slug: "salary-day-comedy",
    title: "Salary Day Reality",
    hindiTitle: "Salary आई और गायब हो गई!",
    description:
      "The shortest celebration in corporate life is salary day.",
    fullDescription:
      "Salary notifications, monthly expenses and the mysterious disappearing bank balance. A relatable comedy performance about earning money and managing everyday expenses.",
    category: "Office",
    duration: "4:30",
    thumbnail: "/images/videos/salary-day.webp",
    video: "/videos/comedy/salary-day.mp4",
    emoji: "💸",
    gradient: "from-emerald-950 via-neutral-900 to-black",
    publishedAt: "2026-12-06",
    tags: ["Salary Comedy", "Office Life", "Corporate"],
  },
  {
    id: 7,
    slug: "desi-jugaad-comedy",
    title: "The Great Indian Jugaad",
    hindiTitle: "देसी जुगाड़ का कोई मुकाबला नहीं!",
    description:
      "Creative solutions to problems nobody expected.",
    fullDescription:
      "Explore the hilarious world of Indian creativity, improvisation and everyday problem-solving through original observational comedy.",
    category: "Desi Comedy",
    duration: "6:10",
    thumbnail: "/images/videos/desi-jugaad.webp",
    video: "/videos/comedy/desi-jugaad.mp4",
    emoji: "🛠️",
    gradient: "from-blue-950 via-neutral-900 to-black",
    publishedAt: "2026-12-07",
    tags: ["Indian Jugaad", "Desi Humour", "Stand-Up"],
  },
  {
    id: 8,
    slug: "log-kya-kahenge",
    title: "Log Kya Kahenge?",
    hindiTitle: "लोग क्या कहेंगे?",
    description:
      "The question that somehow appears in every Indian conversation.",
    fullDescription:
      "A humorous look at social expectations, unnecessary opinions and the everyday pressure of worrying about what other people might think.",
    category: "Social Satire",
    duration: "8:00",
    thumbnail: "/images/videos/log-kya-kahenge.webp",
    video: "/videos/comedy/log-kya-kahenge.mp4",
    emoji: "🤔",
    gradient: "from-rose-950 via-neutral-900 to-black",
    publishedAt: "2026-12-08",
    tags: ["Social Satire", "Indian Society", "Hindi Comedy"],
  },
  {
    id: 9,
    slug: "duet-desi-comedy",
    title: "Double Mic Double Mirchi",
    hindiTitle: "दो माइक्रोफोन, डबल मिर्ची!",
    description:
      "Two performers, hilarious conversations and double the punchlines.",
    fullDescription:
      "Enjoy an entertaining duet comedy performance featuring witty conversations, funny disagreements, spontaneous reactions and relatable Indian everyday situations.",
    category: "Duet Comedy",
    duration: "9:30",
    thumbnail: "/images/videos/duet-comedy.webp",
    video: "/videos/comedy/duet-comedy.mp4",
    emoji: "🎙️",
    gradient: "from-amber-950 via-neutral-900 to-black",
    publishedAt: "2026-12-09",
    tags: ["Duet Comedy", "Double Mic", "Desi Comedy"],
  },
  {
    id: 10,
    slug: "desi-wedding-drama",
    title: "The Great Indian Wedding",
    hindiTitle: "देसी शादी का महा ड्रामा!",
    description:
      "A wedding where everyone has an opinion and nobody has a plan.",
    fullDescription:
      "From wedding preparations to family discussions, discover the funny side of Indian wedding celebrations, traditions and unexpected situations.",
    category: "Desi Comedy",
    duration: "7:50",
    thumbnail: "/images/videos/desi-wedding.webp",
    video: "/videos/comedy/desi-wedding.mp4",
    emoji: "🎉",
    gradient: "from-violet-950 via-neutral-900 to-black",
    publishedAt: "2026-12-10",
    tags: ["Indian Wedding", "Family Comedy", "Desi"],
  },
  {
    id: 11,
    slug: "monday-morning-comedy",
    title: "Monday Morning Problems",
    hindiTitle: "Monday Morning का दर्द!",
    description:
      "When the weekend disappears faster than your motivation.",
    fullDescription:
      "Alarm clocks, Monday meetings and the struggle of returning to everyday routines. A funny and relatable performance about the first working day of the week.",
    category: "Office",
    duration: "5:15",
    thumbnail: "/images/videos/monday-morning.webp",
    video: "/videos/comedy/monday-morning.mp4",
    emoji: "😴",
    gradient: "from-indigo-950 via-neutral-900 to-black",
    publishedAt: "2026-12-11",
    tags: ["Monday Comedy", "Office Comedy", "Work Life"],
  },
  {
    id: 12,
    slug: "free-advice-comedy",
    title: "Free Advice Experts",
    hindiTitle: "मुफ्त सलाह देने वाले लोग!",
    description:
      "Everyone seems to be an expert in somebody else's life.",
    fullDescription:
      "A light-hearted satirical performance about unsolicited advice, everyday opinions and people who always seem to have a solution for everyone else's problems.",
    category: "Social Satire",
    duration: "6:45",
    thumbnail: "/images/videos/free-advice.webp",
    video: "/videos/comedy/free-advice.mp4",
    emoji: "😎",
    gradient: "from-cyan-950 via-neutral-900 to-black",
    publishedAt: "2026-12-12",
    tags: ["Social Satire", "Observational Comedy", "Desi"],
  },
];

export function getVideoBySlug(slug: string) {
  return videos.find((video) => video.slug === slug);
}

export function getFeaturedVideo() {
  return videos.find((video) => video.featured) ?? videos[0];
}

export function getRelatedVideos(
  slug: string,
  category: ComedyCategory,
  limit = 3
) {
  const remainingVideos = videos.filter(
    (video) => video.slug !== slug
  );

  const sameCategory = remainingVideos.filter(
    (video) => video.category === category
  );

  const otherCategories = remainingVideos.filter(
    (video) => video.category !== category
  );

  return [...sameCategory, ...otherCategories].slice(
    0,
    limit
  );
}
