import type { Quiz } from "@/types";

export const quizzes: Quiz[] = [
  {
    id: "qz-1",
    courseId: "crs-1",
    title: "Design systems checkpoint",
    description: "A short check on the language and decisions behind a scalable system.",
    durationMinutes: 15,
    passingScore: 70,
    questionCount: 5,
    status: "completed",
    attemptsAllowed: 2,
    score: 88,
    questions: [
      {
        id: "qz-1-q1",
        prompt: "What is the main difference between a style guide and a design system?",
        options: [
          "A style guide is digital; a design system is printed",
          "A design system encodes decisions in reusable parts; a style guide mostly documents them",
          "A design system only covers color, while a style guide covers everything",
          "There is no meaningful difference",
        ],
        correctIndex: 1,
        explanation:
          "A style guide is documentation. A design system turns those decisions into tokens, components, and rules that can be applied consistently, including the governance around them.",
      },
      {
        id: "qz-1-q2",
        prompt: "Which token name is the best example of a semantic decision?",
        options: ["--purple-500", "--color-6258e8", "--surface-danger", "--card-2"],
        correctIndex: 2,
        explanation:
          "Semantic tokens describe intent rather than appearance, so a theme can change the value without renaming the token. `--surface-danger` survives a rebrand; `--purple-500` does not.",
      },
      {
        id: "qz-1-q3",
        prompt: "Your component library has a button for every team's request. What is the healthiest first response?",
        options: [
          "Build every variant and sort it out later",
          "Audit usage, find the shared intent, and consolidate around a smaller set of composable props",
          "Reject all requests until the next quarter",
          "Let each team maintain its own copy",
        ],
        correctIndex: 1,
        explanation:
          "Variants multiply when intent is unclear. Auditing real usage usually reveals that a handful of composable primitives covers most requests, with slots for the rest.",
      },
      {
        id: "qz-1-q4",
        prompt: "What makes documentation actually reduce decisions?",
        options: [
          "Covering every possible prop in exhaustive detail",
          "Explaining when to use a component, when not to, and what it costs",
          "Embedding the full source code",
          "Replacing examples with a changelog",
        ],
        correctIndex: 1,
        explanation:
          "Good documentation answers the reader's real question: should I use this, and what will it cost me? Exhaustive prop tables are useful reference, not guidance.",
      },
      {
        id: "qz-1-q5",
        prompt: "A design system's adoption is falling. Which signal is most actionable?",
        options: [
          "Total component downloads",
          "The number of tokens defined",
          "Count of local one-off components that duplicate system components",
          "Figma file page count",
        ],
        correctIndex: 2,
        explanation:
          "Duplication tells you where the system is failing its users, usually because the system component does not cover a real need or is harder to use than a local copy.",
      },
    ],
  },
  {
    id: "qz-2",
    courseId: "crs-2",
    title: "Framing the question",
    description: "Checkpoint on decision-first analysis and data hygiene.",
    durationMinutes: 20,
    passingScore: 70,
    questionCount: 5,
    status: "available",
    attemptsAllowed: 2,
    questions: [
      {
        id: "qz-2-q1",
        prompt: "What should you define first when starting an analysis?",
        options: ["The chart type", "The decision the analysis supports", "The color palette", "The final slide count"],
        correctIndex: 1,
        explanation:
          "Starting from the decision keeps the analysis focused. The chart and the slides follow from what someone needs to decide.",
      },
      {
        id: "qz-2-q2",
        prompt: "You find a mean far higher than the median. What is the most likely explanation?",
        options: [
          "The data is normally distributed",
          "A right-skewed distribution or extreme outliers",
          "A calculation error in every case",
          "The sample is too small to matter",
        ],
        correctIndex: 1,
        explanation:
          "The mean is pulled by extremes. A large gap between mean and median usually signals skew or outliers, both of which deserve inspection before reporting either number.",
      },
      {
        id: "qz-2-q3",
        prompt: "Which annotation adds the most value to a line chart?",
        options: [
          "The name of the software used",
          "A marker explaining a sharp drop and what caused it",
          "Every data point labeled",
          "A gradient background",
        ],
        correctIndex: 1,
        explanation:
          "Annotations should explain what a reader would otherwise wonder about. A causal note on a visible anomaly does real work; decoration does not.",
      },
      {
        id: "qz-2-q4",
        prompt: "A stakeholder says your recommendation is wrong because of one anecdote. What is the best response?",
        options: [
          "Repeat the same chart more slowly",
          "Acknowledge the case, check whether it represents a pattern, and show what the data says about it",
          "Ignore the comment and move on",
          "Remove the uncertainty from your charts",
        ],
        correctIndex: 1,
        explanation:
          "Anecdotes often point to a real gap. Treating the case as a hypothesis and testing it against the data is more persuasive than repeating your original slide.",
      },
      {
        id: "qz-2-q5",
        prompt: "When is a table a better choice than a chart?",
        options: [
          "When you need precise lookup values across many attributes",
          "When you want to show a trend over time",
          "When you have exactly two numbers",
          "Never; charts are always clearer",
        ],
        correctIndex: 0,
        explanation:
          "Tables win when readers need exact numbers or many attributes per row. Charts win when the comparison or shape matters more than the values.",
      },
    ],
  },
  {
    id: "qz-3",
    courseId: "crs-3",
    title: "Server and client boundaries",
    description: "Checkpoint on Next.js architecture decisions.",
    durationMinutes: 20,
    passingScore: 75,
    questionCount: 5,
    status: "available",
    attemptsAllowed: 2,
    questions: [
      {
        id: "qz-3-q1",
        prompt: "What is a good reason to mark a component as a client component?",
        options: [
          "It fetches data once on the server",
          "It needs local interactivity, browser APIs, or client state",
          "It contains JSX",
          "It imports a CSS module",
        ],
        correctIndex: 1,
        explanation:
          "Client components are for interactivity and browser-only concerns. Data fetching alone is usually better on the server, and JSX alone does not require the client.",
      },
      {
        id: "qz-3-q2",
        prompt: "A page component receives `params`. In the current App Router, how should you treat it?",
        options: [
          "As a plain synchronous object",
          "As a promise you await in an async component",
          "As a global window property",
          "As a function you call twice",
        ],
        correctIndex: 1,
        explanation:
          "`params` and `searchParams` are asynchronous in the App Router. Await them inside an async server component.",
      },
      {
        id: "qz-3-q3",
        prompt: "Where should a cart's open/closed drawer state live?",
        options: ["In the database", "In client state", "In a CSS variable", "In the URL hash always"],
        correctIndex: 1,
        explanation:
          "Ephemeral interface state belongs on the client. Database state is for things that must persist or be shared; a drawer toggle usually is neither.",
      },
      {
        id: "qz-3-q4",
        prompt: "What does a `revalidatePath` call do?",
        options: [
          "Restarts the development server",
          "Purges cached data for a route so the next request gets fresh content",
          "Forces the browser to reload",
          "Validates a form field",
        ],
        correctIndex: 1,
        explanation:
          "It is a cache invalidation tool. After a mutation, you revalidate affected paths so users see fresh server-rendered data.",
      },
      {
        id: "qz-3-q5",
        prompt: "Which is the most reliable accessibility habit?",
        options: [
          "Adding ARIA to every element",
          "Using semantic HTML first and testing with a keyboard",
          "Setting contrast at the end of the project",
          "Hiding labels visually but not semantically",
        ],
        correctIndex: 1,
        explanation:
          "Native semantics cover most needs, and keyboard testing catches real failures that automated checks miss. ARIA is a patch, not a foundation.",
      },
    ],
  },
  {
    id: "qz-4",
    courseId: "crs-4",
    title: "Behavioral checkpoint",
    description: "Quick check on decision patterns and ethical design.",
    durationMinutes: 15,
    passingScore: 70,
    questionCount: 5,
    status: "completed",
    attemptsAllowed: 3,
    score: 76,
    questions: [
      {
        id: "qz-4-q1",
        prompt: "The default option in a setting is powerful primarily because it:",
        options: [
          "Is always the best option",
          "Reduces effort and is treated as an implicit recommendation",
          "Cannot be changed",
          "Only appears once",
        ],
        correctIndex: 1,
        explanation:
          "Defaults work through effort reduction and implied endorsement. That power is why choosing them responsibly matters.",
      },
      {
        id: "qz-4-q2",
        prompt: "Loss aversion suggests people will:",
        options: [
          "Weigh a gain more heavily than an equal loss",
          "Weigh a loss more heavily than an equal gain",
          "Ignore both gains and losses",
          "Only respond to prices",
        ],
        correctIndex: 1,
        explanation:
          "Losses loom larger than equivalent gains. It explains reluctance to cancel, but also why aggressive loss framing can feel manipulative.",
      },
      {
        id: "qz-4-q3",
        prompt: "Which is an example of a dark pattern?",
        options: [
          "Showing the price before checkout",
          "Making cancellation intentionally hard to find",
          "Offering a free trial with a clear end date",
          "Summarizing terms in plain language",
        ],
        correctIndex: 1,
        explanation:
          "Obstruction that benefits the business at the user's expense is a dark pattern. A clear trial or plain terms are the opposite.",
      },
      {
        id: "qz-4-q4",
        prompt: "What makes a behavioral experiment more trustworthy?",
        options: [
          "A large swing in the metric after launch",
          "A pre-registered hypothesis, a control group, and a guardrail metric",
          "Anecdotes from three power users",
          "Testing only the final version",
        ],
        correctIndex: 1,
        explanation:
          "Commit to the hypothesis before you see the data, compare against a control, and watch for harm. Otherwise you are just narrating noise.",
      },
      {
        id: "qz-4-q5",
        prompt: "An onboarding redesign increases sign-ups but drops week-2 retention. What should you conclude?",
        options: [
          "Ship it; sign-ups are the top of the funnel",
          "Investigate whether the redesign attracted users who were never a fit, and check the guardrail",
          "Delete the experiment",
          "Increase the price",
        ],
        correctIndex: 1,
        explanation:
          "A win at one stage with a loss downstream may be a vanity improvement. The guardrail metric is exactly the signal you set up to catch this.",
      },
    ],
  },
  {
    id: "qz-5",
    courseId: "crs-6",
    title: "Transformation check",
    description: "Checkpoint on matrices as actions and eigen-intuition.",
    durationMinutes: 25,
    passingScore: 70,
    questionCount: 5,
    status: "upcoming",
    attemptsAllowed: 2,
    questions: [
      {
        id: "qz-5-q1",
        prompt: "Geometrically, a 2x2 matrix with determinant 0 does what to the plane?",
        options: [
          "Rotates it",
          "Collapses it onto a line (or a point)",
          "Moves it without distortion",
          "Reflects it perfectly",
        ],
        correctIndex: 1,
        explanation:
          "A zero determinant means the area scale is zero: space is squashed onto a lower-dimensional set, which is why the matrix has no inverse.",
      },
      {
        id: "qz-5-q2",
        prompt: "What is an eigenvector of a transformation?",
        options: [
          "Any vector that changes direction",
          "A vector that only scales, without rotating, under the transformation",
          "The longest vector in the basis",
          "A vector with integer coordinates",
        ],
        correctIndex: 1,
        explanation:
          "Eigenvectors keep their direction; the eigenvalue tells you how much they stretch or flip. They describe the stable directions of a transformation.",
      },
      {
        id: "qz-5-q3",
        prompt: "Matrix multiplication is best understood as:",
        options: [
          "Adding two grids of numbers",
          "Composing two transformations, applying the right one first",
          "Sorting columns",
          "A special case of averaging",
        ],
        correctIndex: 1,
        explanation:
          "AB means apply B, then A. The order matters because transformations generally do not commute.",
      },
      {
        id: "qz-5-q4",
        prompt: "The dot product of two vectors is zero. What does that tell you?",
        options: ["They are parallel", "They are perpendicular", "They are equal", "One must be zero"],
        correctIndex: 1,
        explanation:
          "The dot product measures alignment. Zero means no projection of one onto the other: perpendicular in the usual Euclidean sense.",
      },
      {
        id: "qz-5-q5",
        prompt: "Why do powers of a matrix matter for dynamics?",
        options: [
          "They are easier to type",
          "Repeated application models systems evolving step by step, and eigenvectors predict the long-run behavior",
          "They always converge to zero",
          "They avoid eigenvalues entirely",
        ],
        correctIndex: 1,
        explanation:
          "If a state evolves by a fixed transformation each step, the dominant eigenvalue drives the long-run behavior. That is the bridge between linear algebra and dynamical systems.",
      },
    ],
  },
  {
    id: "qz-6",
    courseId: "crs-9",
    title: "Learning science check",
    description: "Short check on memory, practice, and attention.",
    durationMinutes: 12,
    passingScore: 70,
    questionCount: 5,
    status: "available",
    attemptsAllowed: 3,
    questions: [
      {
        id: "qz-6-q1",
        prompt: "Which study method produces the most durable memory?",
        options: [
          "Rereading the chapter twice",
          "Highlighting key sentences",
          "Testing yourself and spacing the attempts",
          "Watching the lecture at 2x speed",
        ],
        correctIndex: 2,
        explanation:
          "Retrieval plus spacing outperforms passive review in most experiments. The difficulty is the point: effortful recall strengthens memory.",
      },
      {
        id: "qz-6-q2",
        prompt: "The 'fluency illusion' refers to:",
        options: [
          "Mistaking ease of reading for having learned the material",
          "Speaking a language fluently",
          "Reading faster than average",
          "Forgetting a word mid-sentence",
        ],
        correctIndex: 0,
        explanation:
          "Smooth, easy reading feels like understanding, but recognition is not retrieval. A blank page reveals the difference.",
      },
      {
        id: "qz-6-q3",
        prompt: "Interleaving practice (mixing problem types) usually feels harder and:",
        options: ["Reduces learning", "Improves transfer and discrimination between problem types", "Only helps athletes", "Is identical to blocked practice"],
        correctIndex: 1,
        explanation:
          "Mixing forces you to choose the right approach, not just execute one. It feels worse and works better for discrimination.",
      },
      {
        id: "qz-6-q4",
        prompt: "Why is sleep relevant to learning?",
        options: [
          "It has no measurable role",
          "Consolidation happens during sleep, strengthening what was practiced",
          "It only affects motivation",
          "It replaces the need for practice",
        ],
        correctIndex: 1,
        explanation:
          "Sleep plays an active role in consolidation. Trading it for more study hours often trades quality for quantity.",
      },
      {
        id: "qz-6-q5",
        prompt: "The most sustainable study habit is usually one that:",
        options: [
          "Depends on high motivation",
          "Is small, scheduled, and retrievable in a bad week",
          "Requires a perfect environment",
          "Involves long sessions once a month",
        ],
        correctIndex: 1,
        explanation:
          "Habits survive on low friction and consistency. Designing for your worst week is more useful than designing for your best one.",
      },
    ],
  },
];

export const quizById = (id: string): Quiz | undefined => quizzes.find((quiz) => quiz.id === id);
