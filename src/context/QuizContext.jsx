import { createContext, useContext, useState } from "react";

// 1. Create context
const QuizContext = createContext();

// 2. Provider component
export function QuizProvider({ children }) {
  const [questions] = useState([
    {
      id: 1,
      question: "What is the capital of France?",
      options: ["Paris", "Berlin", "Madrid", "Rome"],
      answer: "Paris",
    },
    {
      id: 2,
      question: "Which language is used in React?",
      options: ["Python", "JavaScript", "C++", "Java"],
      answer: "JavaScript",
    },
  ]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");

  // move to next question
  const nextQuestion = () => {
    if (selectedOption === questions[currentQuestionIndex].answer) {
      setScore(score + 1);
    }
    setSelectedOption("");
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption("");
  };

  return (
    <QuizContext.Provider
      value={{
        questions,
        currentQuestionIndex,
        score,
        selectedOption,
        setSelectedOption,
        nextQuestion,
        restartQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

// 3. Custom hook
export function useQuiz() {
  return useContext(QuizContext);
}
