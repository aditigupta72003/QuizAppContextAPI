import { useQuiz } from "../context/QuizContext";
import Option from "./Option";

export default function Question() {
  const { questions, currentQuestionIndex } = useQuiz();
  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div>
      <h2>
        Q{currentQuestionIndex + 1}. {currentQuestion.question}
      </h2>
      <div>
        {currentQuestion.options.map((opt, i) => (
          <Option key={i} option={opt} />
        ))}
      </div>
    </div>
  );
}
