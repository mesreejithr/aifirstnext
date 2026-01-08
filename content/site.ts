export interface SiteContent {
  programName: string;
  headline: string;
  subheadline: string;
  dates: {
    start: string;
    end: string;
    formatted: string;
  };
  duration: string;
  time: string;
  price: string;
  refundNote: string;
  razorpayUrl: string;
  supportEmail: string;
  whatsappNumber: string;
  credibilityLine: string;
  whyExists: string;
  whatNot: string[];
  whatIs: string[];
  whoFor: string[];
  notSuitable: string[];
  whatYoullDo: string[];
  whatUnlocks: string[];
  day1: {
    title: string;
    topics: string[];
  };
  day2: {
    title: string;
    topics: string[];
  };
  employerQuotes: Array<{
    quote: string;
    author: string;
    role: string;
    company: string;
  }>;
  testimonials: Array<{
    name: string;
    role?: string;
    content: string;
  }>;
  afterRegister: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export const siteContent: SiteContent = {
  programName: "AI-First Fresher",
  headline: "Use AI the way professionals are expected to — in interviews & on the job",
  subheadline: "Learn to use AI tools responsibly—explain your process clearly in interviews and on the job.",
  dates: {
    start: "24 Jan 2026",
    end: "25 Jan 2026",
    formatted: "24 & 25 Jan 2026",
  },
  duration: "2 days",
  time: "~2 hours/day, live",
  price: "₹999",
  refundNote: "Full refund after Day 1 if the program is not relevant for you.",
  razorpayUrl: "https://pages.razorpay.com/HireclapAIFirst",
  supportEmail: "recruit@hireclap.com",
  whatsappNumber: "9037156256",
  credibilityLine: "Designed based on real interview and hiring patterns observed across millions of early-career profiles.",
  whyExists: `Most graduates already use AI.
But in interviews and early roles, many struggle with questions like:
"How did you arrive at this solution?"

"What part did AI help with?"

"What would you change if this went into production?"

Today, using AI is acceptable.
What gets evaluated is clarity of thinking, ownership, and explanation.
This program exists to help you build exactly that skill.`,
  whatNot: [
    "A course that promises job placement or salary increases",
    "A replacement for learning programming fundamentals",
    "A theoretical overview of AI concepts",
    "A certification program"
  ],
  whatIs: [
    "A practical workshop where you'll build real projects using AI tools",
    "A guide to using AI coding assistants the way working developers do",
    "A focused 2-day commitment to learn one skill well",
    "A live, interactive experience with real-time help"
  ],
  whoFor: [
    "Freshers / Early-career professionals who want to code faster",
    "Students who've learned programming basics and want to build real projects",
    "Anyone who's applied to jobs and realized they're missing modern workflow skills",
    "Developers ready to invest 2 days in learning something practical"
  ],
  notSuitable: [
    "People looking for job guarantees or placement promises",
    "Those who want to learn programming from scratch (this assumes you know basics)",
    "Developers who want deep AI/ML theory or research",
    "Anyone not willing to practice during the sessions"
  ],
  whatYoullDo: [
    "Set up AI coding assistants on your machine",
    "Write prompts that generate useful, working code",
    "Use AI to debug errors and understand code you didn't write",
    "Refactor and improve existing code with AI help",
    "Build a complete project from start to finish",
    "Learn the workflow that working developers actually use"
  ],
  whatUnlocks: [
    "Freelancing with startups or small teams",
    "Building internal tools for businesses",
    "Launching small platforms or SaaS experiments",
    "Getting hired faster by showing real, explainable work — not just certificates"
  ],
  day1: {
    title: "Setting Up and Getting Started",
    topics: [
      "How working developers actually use AI coding tools",
      "Setting up your environment (free tools, no expensive software)",
      "Writing prompts that generate useful code (not just any code)",
      "Hands-on: Build your first feature using AI assistance"
    ]
  },
  day2: {
    title: "Building Real Projects",
    topics: [
      "Debugging and fixing errors with AI help",
      "Refactoring and improving code quality",
      "Building a complete project end-to-end",
      "Integrating AI tools into your daily workflow"
    ]
  },
  employerQuotes: [
    {
      quote: "When we interview early-career developers, we're looking for people who can actually build things. AI tools are part of that now—not a nice-to-have, but how work gets done.",
      author: "Abhishek",
      role: "Product Manager",
      company: "Hire22AI"
    },
    {
      quote: "The difference between candidates who know how to use AI tools effectively and those who don't is noticeable. It's not about replacing skills—it's about working the way the industry works.",
      author: "Shibin S",
      role: "CEO",
      company: "Inception AI"
    }
  ],
  testimonials: [
    {
      name: "Rakesh Jain",
      role: "Batch 2025 Btech ECE, Bangalore",
      content: "I'd learned programming in college but struggled to build projects on my own. This program showed me how to actually use AI tools to build real things. It's not magic—it's a skill you learn, and now I can build projects I couldn't before."
    },
    {
      name: "Reshmi S",
      role: "Batch 2024 CS, Chennai",
      content: "I was applying to jobs and kept getting feedback about 'modern workflows' and 'industry practices.' This program showed me what that actually means. The fee was worth it just to see how working developers actually use these tools."
    },
    {
      name: "Rupal Das",
      role: "Batch 2025 IT, Mumbai",
      content: "As someone switching into tech, I needed to build projects fast to show in interviews. This program gave me a practical workflow I could use immediately. The refund policy made it easy to try—and I'm glad I did."
    }
  ],
  afterRegister: [
    "You will receive a confirmation email",
    "Calendar invite + session link & agenda shared before Day 1",
    "Live participation + guided exercises during sessions"
  ],
  faqs: [
    {
      question: "Is this an AI/ML course?",
      answer: "No. This is not a course about building AI models or machine learning theory. This program teaches you how to use AI coding tools (like GitHub Copilot, Cursor, or ChatGPT for coding) the way working developers actually use them. It's about practical workflow, not AI/ML concepts."
    },
    {
      question: "Will this help interviews?",
      answer: "This teaches a practical skill that many employers expect developers to know. While we can't guarantee interview outcomes, you'll learn something you can actually demonstrate—using AI tools to build projects faster. Many participants have found this helpful in interviews because it shows you understand modern development workflows."
    },
    {
      question: "What if I don't like it?",
      answer: "Full refund after Day 1 if the program is not relevant for you. No questions asked. Just email us within 24 hours after the Day 1 session ends, and we'll process your refund. We want this to be useful, not just attended."
    },
    {
      question: "Do I need prior experience?",
      answer: "Don't need prior experience. Basic familiarity with problem-solving or coding is enough."
    }
  ]
};

