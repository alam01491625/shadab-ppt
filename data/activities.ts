export const matchingActivity = [
  { term: "Machine Learning", definition: "Systems that learn from data and improve without explicit programming." },
  { term: "Natural Language Processing", definition: "Technology that enables computers to understand and generate human text." },
  { term: "Knowledge Tracing", definition: "Tracking a student's mastery of specific concepts over time." },
  { term: "Generative AI", definition: "Models that can create new content, such as text, images, or code." },
  { term: "Algorithmic Bias", definition: "Systematic and repeatable errors in a computer system that create unfair outcomes." }
];

export const workflowActivity = [
  { id: "step1", text: "Student inputs a question." },
  { id: "step2", text: "NLP parses the text to understand intent." },
  { id: "step3", text: "AI queries the educational knowledge base." },
  { id: "step4", text: "LLM generates a pedagogical response." },
  { id: "step5", text: "Response is displayed to the student." }
];

export const quizQuestions = [
  {
    question: "Which of the following is the best example of Natural Language Processing (NLP) in education?",
    options: [
      "A spreadsheet calculating average grades.",
      "An automated system that grades essays based on grammar and structure.",
      "A database storing student attendance records.",
      "A video lecture playing on a loop."
    ],
    correctAnswerIndex: 1
  },
  {
    question: "What is the primary goal of an Intelligent Tutoring System (ITS)?",
    options: [
      "To replace teachers entirely.",
      "To provide immediate, customized feedback to learners.",
      "To lock students out of their devices if they get answers wrong.",
      "To generate random multiple-choice questions."
    ],
    correctAnswerIndex: 1
  },
  {
    question: "What does 'Algorithmic Bias' refer to in the context of AI grading?",
    options: [
      "The AI grading too quickly.",
      "The AI systematically grading certain demographic groups unfairly due to skewed training data.",
      "The AI refusing to grade math tests.",
      "The AI giving everyone perfect scores."
    ],
    correctAnswerIndex: 1
  }
];
