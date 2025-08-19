import { useQuiz } from "../context/QuizContext";

export default function NextButton() {
  const { selectedOption, nextQuestion } = useQuiz();

  return (
    <button
      onClick={nextQuestion}
      disabled={!selectedOption}
      style={{
        marginTop: "15px",
        padding: "10px 20px",
        background: "#007bff",
        color: "white",
        border: "none",
        cursor: selectedOption ? "pointer" : "not-allowed",
      }}
    >
      Next
    </button>
  );
}
