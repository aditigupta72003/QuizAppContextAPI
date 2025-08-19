import { useQuiz } from "../context/QuizContext";

export default function Scoreboard() {
  const { score, questions, currentQuestionIndex } = useQuiz();

  return (
    <div style={{ marginBottom: "10px" }}>
      <p>
        Score: {score} / {questions.length}
      </p>
      <p>
        Question {currentQuestionIndex + 1} of {questions.length}
      </p>
    </div>
  );
}
