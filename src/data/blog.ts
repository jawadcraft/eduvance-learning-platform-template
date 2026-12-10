import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    id: "post-1",
    slug: "studying-smarter-not-longer",
    title: "Studying smarter is mostly about what you stop doing",
    excerpt:
      "Rereading feels productive. Highlighting feels productive. Neither survives contact with a blank page. Here is what the evidence actually supports.",
    category: "Learning",
    date: "2026-12-02",
    readTime: "6 min read",
    author: "Dr. Sana Malik",
    cover: 1,
    content: [
      "Most study advice adds something: a new app, a new method, a new color of highlighter. The research points in the other direction. The highest-leverage change is usually subtraction, giving up activities that feel like learning but leave no durable trace.",
      "Rereading is the clearest example. It increases familiarity, and familiarity feels like understanding. But when the page is gone, familiarity does not retrieve itself. Testing yourself does, even when it feels worse in the moment. That discomfort is the mechanism, not a side effect.",
      "The same logic applies to notes. A beautiful note system that never gets revisited is a museum, not a practice. The useful question is not 'how should I capture this?' but 'when will I have to recall it?' Design backwards from retrieval.",
      "A practical starting point for the next week: pick one topic, write five questions about it from memory, and answer them two days later. That is twenty minutes. It will outperform an hour of rereading, and you will know more about what you actually know.",
    ],
  },
  {
    id: "post-2",
    slug: "design-tokens-are-decisions",
    title: "Design tokens are decisions, not colors",
    excerpt:
      "A token system is a way of writing down intent. If your token names describe appearance, a rebrand will break everything that matters.",
    category: "Design",
    date: "2026-11-24",
    readTime: "8 min read",
    author: "Zara Siddiqui",
    cover: 2,
    content: [
      "The first token set most teams write looks like a paint catalog: blue-500, gray-100, red-600. It is accurate and it ages badly. The moment the brand shifts, every name is a lie, and the migration becomes an archaeology project.",
      "Semantic naming forces the harder, more useful conversation. What is this color for? If the answer is 'a destructive action', then the token is surface-danger, and the actual hue is a theme decision. Dark mode becomes a swap instead of a hunt.",
      "There is a limit to how far semantics should go. You still need a primitive layer, and you still need designers and engineers to share the same vocabulary. The goal is not abstraction for its own sake; it is making the common decision cheap and the uncommon one visible.",
      "A test I like: rename your brand tomorrow. How many token names survive? The ones that do are the ones carrying intent.",
    ],
  },
  {
    id: "post-3",
    slug: "charts-that-argue",
    title: "A chart should argue, not decorate",
    excerpt:
      "Before you pick a chart type, decide what you want someone to believe. The rest is craft, and most of it is subtraction.",
    category: "Data",
    date: "2026-11-10",
    readTime: "7 min read",
    author: "Hamza Farooq",
    cover: 3,
    content: [
      "The most common chart question is 'which chart should I use?' It is the second question. The first is: what comparison should the reader make, and what should they conclude from it? A chart that does not have an answer to that is decoration.",
      "Once the argument is clear, most chart choices resolve themselves. Comparing categories? Bars, sorted. Showing change over time? A line, with the interesting moment annotated. Distribution? Maybe a histogram, or maybe just a few honest numbers.",
      "Then comes subtraction. Remove the gridlines that do not help, the legend that repeats the labels, the gradient that implies meaning that is not there. Every element should either carry data or reduce the effort of reading it.",
      "Finally, annotate. A sharp sentence near the inflection point does more than a paragraph in the appendix. You did the analysis so the reader does not have to.",
    ],
  },
  {
    id: "post-4",
    slug: "ai-features-deserve-honest-interfaces",
    title: "AI features deserve honest interfaces",
    excerpt:
      "Confidence is not the same as correctness. The interface has to carry the difference, because the model will not.",
    category: "Product",
    date: "2026-10-28",
    readTime: "5 min read",
    author: "Zainab Raza",
    cover: 4,
    content: [
      "Every AI interface is making a promise it cannot always keep. The question is whether the design makes that promise honestly. A progress bar that lies, a response that sounds certain when it is guessing, a retry button that hides what went wrong: these are interface decisions, not model decisions.",
      "The most useful design pattern I have found is showing the shape of the uncertainty. Not a raw confidence score, which people misread, but concrete affordances: here is what the system used, here is what it could not find, here is how to check it.",
      "Failure states deserve the same craft as success states. An empty result with a clear next step is better than a plausible hallucination, and much better than a spinner that never resolves.",
      "Treat the model as a material with opinions. Design the seam between its uncertainty and the person's judgment, and be specific about which side is responsible for what.",
    ],
  },
  {
    id: "post-5",
    slug: "the-quiet-work-of-teaching-well",
    title: "The quiet work of teaching well",
    excerpt:
      "Great courses are not performance. They are sequencing, feedback, and the discipline to leave things out.",
    category: "Teaching",
    date: "2026-10-14",
    readTime: "6 min read",
    author: "Prof. Kamran Ali",
    cover: 1,
    content: [
      "Students often remember the charisma of a teacher, but what actually helps them is sequence. The right idea at the right moment, with just enough difficulty to require effort and just enough support to be possible.",
      "This is why coverage is a poor goal. A course that touches everything is usually a course where nothing is practiced. Deciding what to leave out is the work, and it is harder than adding one more fascinating topic.",
      "Feedback matters for the same reason. Not the grade, but the specific observation that helps someone see their own work differently. 'This is vague' is useless; 'this paragraph explains what the scene should show' is teachable.",
      "The best teaching I have done felt unremarkable in the moment. The design was in the preparation, in the questions I expected, and in the space I left for someone else to think.",
    ],
  },
  {
    id: "post-6",
    slug: "what-a-portfolio-should-prove",
    title: "What a portfolio should prove",
    excerpt:
      "Not that you can make things. That you can make decisions, and explain them under pressure.",
    category: "Careers",
    date: "2026-09-30",
    readTime: "4 min read",
    author: "Ali Hassan",
    cover: 2,
    content: [
      "A portfolio is not a gallery. It is an argument about how you think. Three careful projects with visible reasoning beat twelve polished screens every time.",
      "For each project, answer four questions: what was the problem, what did you decide, what did you trade away, and what would you do differently? The last question is the one that reveals experience.",
      "Keep the presentation quiet. Let the work carry the drama, and let your sentences be short enough to read in a hurry. You are not only showing craft; you are showing what it is like to work with you.",
    ],
  },
];

export const blogBySlug = (slug: string): BlogPost | undefined => blogPosts.find((post) => post.slug === slug);
