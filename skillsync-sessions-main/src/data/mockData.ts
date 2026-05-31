export interface User {
  id: string;
  name: string;
  email: string;
  skillsOffered: string[];
  skillsWanted: string[];
  bio: string;
  avatar: string;
  rating: number;
  sessionsCompleted: number;
}

export interface SkillRequest {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  receiverId: string;
  receiverName: string;
  message: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
  skillOffered: string;
  skillWanted: string;
}

export interface Session {
  id: string;
  partnerName: string;
  partnerAvatar: string;
  skill: string;
  date: string;
  duration: string;
  rating: number;
}

export interface LearningProgress {
  skill: string;
  progress: number;
  color: string;
}

export const currentUser: User = {
  id: "u1",
  name: "Alex Chen",
  email: "alex@codeswap.dev",
  skillsOffered: ["Python", "Django", "Machine Learning"],
  skillsWanted: ["React", "TypeScript", "GraphQL"],
  bio: "Full-stack dev passionate about ML and open source. 5+ years of Python experience, looking to level up my frontend game.",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  rating: 4.7,
  sessionsCompleted: 23,
};

export const mockUsers: User[] = [
  {
    id: "u2",
    name: "Sarah Kim",
    email: "sarah@dev.com",
    skillsOffered: ["React", "TypeScript", "Next.js"],
    skillsWanted: ["Python", "Machine Learning"],
    bio: "Frontend specialist with 4 years of React experience.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    rating: 4.9,
    sessionsCompleted: 31,
  },
  {
    id: "u3",
    name: "Marcus Johnson",
    email: "marcus@dev.com",
    skillsOffered: ["Go", "Kubernetes", "Docker"],
    skillsWanted: ["Python", "Django"],
    bio: "DevOps engineer who loves Go and cloud infrastructure.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    rating: 4.5,
    sessionsCompleted: 18,
  },
  {
    id: "u4",
    name: "Priya Patel",
    email: "priya@dev.com",
    skillsOffered: ["GraphQL", "Node.js", "PostgreSQL"],
    skillsWanted: ["Machine Learning", "Python"],
    bio: "Backend developer specializing in API design.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    rating: 4.8,
    sessionsCompleted: 27,
  },
  {
    id: "u5",
    name: "Tom Rivera",
    email: "tom@dev.com",
    skillsOffered: ["Rust", "WebAssembly", "C++"],
    skillsWanted: ["React", "TypeScript"],
    bio: "Systems programmer exploring the web ecosystem.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tom",
    rating: 4.3,
    sessionsCompleted: 12,
  },
  {
    id: "u6",
    name: "Yuki Tanaka",
    email: "yuki@dev.com",
    skillsOffered: ["React", "Vue.js", "Svelte"],
    skillsWanted: ["Django", "Machine Learning"],
    bio: "Frontend enthusiast who loves all JS frameworks.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yuki",
    rating: 4.6,
    sessionsCompleted: 20,
  },
];

export const mockRequests: SkillRequest[] = [
  {
    id: "r1",
    senderId: "u2",
    senderName: "Sarah Kim",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    receiverId: "u1",
    receiverName: "Alex Chen",
    message: "I'll teach you React and TypeScript, please teach me Python and ML basics!",
    status: "pending",
    createdAt: "2026-03-04",
    skillOffered: "React",
    skillWanted: "Python",
  },
  {
    id: "r2",
    senderId: "u4",
    senderName: "Priya Patel",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    receiverId: "u1",
    receiverName: "Alex Chen",
    message: "Would love to exchange GraphQL knowledge for Python expertise!",
    status: "pending",
    createdAt: "2026-03-03",
    skillOffered: "GraphQL",
    skillWanted: "Python",
  },
  {
    id: "r3",
    senderId: "u1",
    senderName: "Alex Chen",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    receiverId: "u6",
    receiverName: "Yuki Tanaka",
    message: "I can help with Django, would love to learn React from you!",
    status: "accepted",
    createdAt: "2026-03-01",
    skillOffered: "Django",
    skillWanted: "React",
  },
];

export const mockSessions: Session[] = [
  { id: "s1", partnerName: "Sarah Kim", partnerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah", skill: "React Hooks Deep Dive", date: "2026-03-02", duration: "1h 30m", rating: 5 },
  { id: "s2", partnerName: "Marcus Johnson", partnerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus", skill: "Python Basics Session", date: "2026-02-28", duration: "2h", rating: 4 },
  { id: "s3", partnerName: "Priya Patel", partnerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya", skill: "GraphQL Fundamentals", date: "2026-02-25", duration: "1h 15m", rating: 5 },
  { id: "s4", partnerName: "Yuki Tanaka", partnerAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yuki", skill: "JavaScript Debugging", date: "2026-02-20", duration: "45m", rating: 4 },
];

export const mockProgress: LearningProgress[] = [
  { skill: "Python", progress: 85, color: "hsl(175 80% 50%)" },
  { skill: "React", progress: 40, color: "hsl(150 70% 45%)" },
  { skill: "TypeScript", progress: 25, color: "hsl(270 70% 60%)" },
  { skill: "GraphQL", progress: 15, color: "hsl(25 90% 55%)" },
  { skill: "Django", progress: 70, color: "hsl(175 80% 50%)" },
];

// Skill matching: find users whose offered skills match current user's wanted skills AND vice versa
export function getSkillMatches(user: User, allUsers: User[]): (User & { matchScore: number; matchedSkills: { offered: string[]; wanted: string[] } })[] {
  return allUsers
    .filter((u) => u.id !== user.id)
    .map((u) => {
      const theyOfferWeWant = u.skillsOffered.filter((s) => user.skillsWanted.includes(s));
      const weOfferTheyWant = user.skillsOffered.filter((s) => u.skillsWanted.includes(s));
      const matchScore = theyOfferWeWant.length + weOfferTheyWant.length;
      return { ...u, matchScore, matchedSkills: { offered: theyOfferWeWant, wanted: weOfferTheyWant } };
    })
    .filter((u) => u.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore);
}
