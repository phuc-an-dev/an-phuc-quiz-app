import QUIZ_DATA from "../data/quiz-data";

interface ResultProps {
  answerArr: string[];
  onRetake: () => void;
  onReview: () => void;
}

const Result = ({ answerArr, onRetake, onReview }: ResultProps) => {
  const score = answerArr.reduce((acc, answer, index) => {
    return acc + (answer === QUIZ_DATA[index].answer ? 1 : 0);
  }, 0);
  const percentage = (score / QUIZ_DATA.length) * 100;

  return (
    <div className="container result-container">
      <h1>Result</h1>
      <div className="score-display">
        <div className="score-number">{score}</div>
        <div className="score-total">/ {QUIZ_DATA.length}</div>
      </div>
      <p className="result-message">
        {percentage === 100
          ? "Perfect score! Excellent work!"
          : percentage >= 50
          ? "Good job! You passed the quiz."
          : "Keep trying! Better luck next time."}
      </p>
      <div className="result-buttons">
        <button className="btn btn-secondary" onClick={onReview}>
          Review
        </button>
        <button className="btn btn-primary" onClick={onRetake}>
          Retake Quiz
        </button>
      </div>
    </div>
  );
};

export default Result;
