// data/exam10.js

const EXAM_QUESTIONS = [
  {
    id: 1,
    type: "MCQ",
    domain: "Hardware",
    question: "What is the main function of the CPU?",
    options: [
      "Memory storage",
      "Processing instructions",
      "Display output",
      "Network connectivity",
    ],
    correctAnswer: 1,
    explanation:
      "The CPU (Central Processing Unit) is responsible for executing instructions.",
  },
  {
    id: 2,
    type: "MCQ",
    domain: "Software",
    question: "Which of the following is NOT an operating system?",
    options: ["Windows", "Linux", "MySQL", "macOS"],
    correctAnswer: 2,
    explanation:
      "MySQL is a database management system, not an operating system.",
  },
  {
    id: 3,
    type: "TrueFalse",
    domain: "Networking",
    question: "TCP is a connectionless protocol.",
    correctAnswer: false,
    explanation: "TCP is connection-oriented, while UDP is connectionless.",
  },
  // Add more questions here...
];

export default EXAM_QUESTIONS;
window.EXAM_QUESTIONS = EXAM_QUESTIONS;
