import { QuizProvider, useQuiz } from "./context/QuizContext";
import Question from "./components/Question";
import NextButton from "./components/NextButton";
import Scoreboard from "./components/Scoreboard";
import Result from "./components/Result";

function QuizApp() {
  const { questions, currentQuestionIndex } = useQuiz();

  // Quiz end condition
  const isQuizEnd = currentQuestionIndex >= questions.length;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>Quiz App</h1>
      <Scoreboard />
      {isQuizEnd ? (
        <Result />
      ) : (
        <>
          <Question />
          <NextButton />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <QuizProvider>
      <QuizApp />
    </QuizProvider>
  );
}
