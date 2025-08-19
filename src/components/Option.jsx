import { useQuiz } from "../context/QuizContext";

export default function Option({ option }) {
  const { selectedOption, setSelectedOption } = useQuiz();

  return (
    <button
      onClick={() => setSelectedOption(option)}
      style={{
        display: "block",
        margin: "8px 0",
        padding: "10px",
        border: selectedOption === option ? "2px solid green" : "1px solid gray",
        background: selectedOption === option ? "#d1ffd6" : "white",
        cursor: "pointer",
      }}
    >
      {option}
    </button>
  );
}
