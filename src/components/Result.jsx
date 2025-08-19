import { useQuiz } from "../context/QuizContext";

export default function Result() {
  const { score, questions, restartQuiz } = useQuiz();
  const percentage = ((score / questions.length) * 100).toFixed(2);

  return (
    <div>
      <h2>Quiz Completed!</h2>
      <p>
        You scored {score} out of {questions.length} ({percentage}%)
      </p>
      <button
        onClick={restartQuiz}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          background: "green",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Restart Quiz
      </button>
    </div>
  );
}
