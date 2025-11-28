import QUIZ_DATA from "../data/quiz-data";

interface ReviewProps {
  answerArr: string[];
  onRetake: () => void;
}

const Review = ({ answerArr, onRetake }: ReviewProps) => {
  return (
    <div className="container">
      <h1>Review your answers</h1>
      <div className="review-list">
        {QUIZ_DATA.map((item, index) => {
          const { question, answer } = item;
          const userAnswer = answerArr[index];
          const isCorrect = userAnswer === answer;
          return (
            <div className="review-item" key={index}>
              <p className="review-question">
                Question {index + 1}: {question}
              </p>
              <div className="review-answer">
                <p className={`${isCorrect ? "correct" : "incorrect"}`}>
                  <strong>Your answer: </strong>
                  {userAnswer || "No answer selected"}
                </p>
                {!isCorrect && (
                  <p className="correct-answer">
                    <strong>Correct answer: </strong> {answer}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="review-actions">
        <button className="btn btn-primary" onClick={onRetake}>
          Retake Quiz
        </button>
      </div>
    </div>
  );
};

export default Review;
