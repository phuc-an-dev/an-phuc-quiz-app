import { useState } from "react";
import QUIZ_DATA from "../data/quiz-data";

interface QuizProps {
  onFinish: (answers: string[]) => void;
}

const Quiz = ({ onFinish }: QuizProps) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answerArr, setAnswerArr] = useState(
    new Array(QUIZ_DATA.length).fill("")
  );

  const handleNextQuestion = () => {
    if (questionIndex < QUIZ_DATA.length - 1) {
      setQuestionIndex(questionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (questionIndex > 0) {
      setQuestionIndex(questionIndex - 1);
    }
  };

  const handleSelectAnswer = (answer: string) => {
    const newAnswers = [...answerArr];
    newAnswers[questionIndex] = answer;
    setAnswerArr(newAnswers);
  };

  const handleFinishQuiz = () => {
    onFinish(answerArr);
  };

  const { question, options } = QUIZ_DATA[questionIndex];
  const allAnswered = answerArr.every((answer) => answer !== "");

  return (
    <div className="container">
      <h1>Quiz Game</h1>
      <p className="progress">
        Question {questionIndex + 1} / {QUIZ_DATA.length}
      </p>
      <p className="question">{question}</p>
      {options.map((option, index) => (
        <button
          key={index}
          className={`option ${
            option === answerArr[questionIndex] ? "selected" : ""
          }`}
          onClick={() => handleSelectAnswer(option)}
        >
          {option}
        </button>
      ))}
      <div className="nav-buttons">
        {questionIndex !== 0 ? (
          <button
            className="btn btn-secondary"
            onClick={handlePreviousQuestion}
            disabled={questionIndex === 0}
          >
            Previous
          </button>
        ) : (
          <div></div>
        )}
        {questionIndex !== QUIZ_DATA.length - 1 && (
          <button
            className="btn btn-secondary"
            onClick={handleNextQuestion}
            disabled={questionIndex === QUIZ_DATA.length - 1}
          >
            Next
          </button>
        )}
      </div>
      {allAnswered && (
        <button
          className="btn btn-primary btn-full-width"
          disabled={!allAnswered}
          onClick={handleFinishQuiz}
        >
          Finish Quiz
        </button>
      )}
    </div>
  );
};

export default Quiz;
