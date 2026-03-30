const levels = [
  {
    id: 1,
    slug: "level-1",
    title: "Home Row Letters",
    description: "Introduction to home row alphabet keys.",
    content: [
      "Keys: A, S, D, F",
      "Keys: J, K, L",
      "Location: Middle row of the keyboard",
      "Focus: Lowercase letters",
      "Combine: A S D F J K L"
    ],
    images: ["/assets/courses/level-0.webp", "/assets/courses/level-1.webp"],
    videos: ["https://www.youtube.com/embed/tU_AXrvQjpo?si=MfUCN_RKrPMNp7Q3"]
  },
  {
    id: 2,
    slug: "level-2",
    title: "Top Row Left Side",
    description: "Learn left-side top row letters.",
    content: [
      "Keys: Q, W, E",
      "Keys: R, T",
      "Location: Top row (left side)",
      "Focus: Lowercase letters",
      "Combine: Q W E R T"
    ],
    images: ["/assets/courses/level-2.webp", "/assets/courses/level-3.webp"],
    videos: ["https://www.youtube.com/embed/tU_AXrvQjpo?si=MfUCN_RKrPMNp7Q3"]
  },
  {
    id: 3,
    slug: "level-3",
    title: "Top Row Right Side",
    description: "Learn right-side top row letters.",
    content: [
      "Keys: Y, U",
      "Keys: I, O, P",
      "Location: Top row (right side)",
      "Focus: Lowercase letters",
      "Combine: Y U I O P"
    ],
    images: ["/assets/courses/level-4.webp", "/assets/courses/level-5.webp"],
    videos: ["https://www.youtube.com/embed/tU_AXrvQjpo?si=MfUCN_RKrPMNp7Q3"]
  },
  {
    id: 4,
    slug: "level-4",
    title: "Bottom Row Left Side",
    description: "Learn left-side bottom row letters.",
    content: [
      "Keys: Z, X",
      "Keys: C, V, B",
      "Location: Bottom row (left side)",
      "Focus: Lowercase letters",
      "Combine: Z X C V B"
    ],
    images: ["/assets/courses/level-6.webp", "/assets/courses/level-6.webp"],
    videos: ["https://www.youtube.com/embed/tU_AXrvQjpo?si=MfUCN_RKrPMNp7Q3"]
  },
  {
    id: 5,
    slug: "level-5",
    title: "Bottom Row Right Side",
    description: "Learn right-side bottom row letters.",
    content: [
      "Keys: N",
      "Key: M",
      "Location: Bottom row (right side)",
      "Focus: Lowercase letters",
      "Combine: N M"
    ],
  images: ["/assets/courses/level-6.webp", "/assets/courses/level-6.webp"],
    videos: ["https://www.youtube.com/embed/tU_AXrvQjpo?si=MfUCN_RKrPMNp7Q3"]
  },
  {
    id: 6,
    slug: "level-6",
    title: "All Lowercase Letters",
    description: "Combine all lowercase alphabets.",
    content: [
      "Letters: A–F",
      "Letters: G–L",
      "Location: Top, middle, and bottom rows",
      "Focus: Lowercase only",
      "Combine: A–Z"
    ],
  images: ["/assets/courses/level-6.webp", "/assets/courses/level-6.webp"],
    videos: ["https://www.youtube.com/embed/tU_AXrvQjpo?si=MfUCN_RKrPMNp7Q3"]
  },
  {
    id: 7,
    slug: "level-7",
    title: "Uppercase Letters (Shift)",
    description: "Introduction to capital letters using Shift key.",
    content: [
      "Keys: A–F (uppercase)",
      "Keys: G–Z (uppercase)",
      "Location: Same alphabet keys + Shift key",
      "Focus: Capital letters only",
      "Combine: A–Z (uppercase)"
    ],
  images: ["/assets/courses/level-6.webp", "/assets/courses/level-6.webp"],
    videos: ["https://www.youtube.com/embed/tU_AXrvQjpo?si=MfUCN_RKrPMNp7Q3"]
  },
  {
    id: 8,
    slug: "level-8",
    title: "Mixed Case Letters",
    description: "Practice lowercase and uppercase together.",
    content: [
      "Keys: a–f + A–F",
      "Keys: g–z + G–Z",
      "Location: All alphabet rows + Shift",
      "Focus: Mixed case letters",
      "Combine: a–z + A–Z"
    ],
  images: ["/assets/courses/level-6.webp", "/assets/courses/level-6.webp"],
    videos: ["https://www.youtube.com/embed/tU_AXrvQjpo?si=MfUCN_RKrPMNp7Q3"]
  },
  {
    id: 9,
    slug: "level-9",
    title: "Alphabet Word Practice",
    description: "Form simple words using alphabet keys.",
    content: [
      "Lowercase word letters",
      "Uppercase word letters",
      "Location: All alphabet keys",
      "Focus: Letter combinations",
      "Combine: Mixed case words"
    ],
  images: ["/assets/courses/level-6.webp", "/assets/courses/level-6.webp"],
    videos: ["https://www.youtube.com/embed/tU_AXrvQjpo?si=MfUCN_RKrPMNp7Q3"]
  },
  {
    id: 10,
    slug: "level-10",
    title: "Final Alphabet Mastery",
    description: "Complete alphabet coverage practice.",
    content: [
      "Lowercase A–Z",
      "Uppercase A–Z",
      "Location: Full keyboard alphabet area",
      "Focus: All letter variations",
      "Combine: a–z + A–Z"
    ],
  images: ["/assets/courses/level-6.webp", "/assets/courses/level-6.webp"],
    videos: ["https://www.youtube.com/embed/tU_AXrvQjpo?si=MfUCN_RKrPMNp7Q3"]
  }
];

export default levels;