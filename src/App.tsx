import { useState } from "react";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import Review from "./components/Review";

function App() {
  const [view, setView] = useState("quiz");
  const [answerArr, setAnswerArr] = useState<string[]>([]);

  const handleRetakeQuiz = () => {
    setAnswerArr([]);
    setView("quiz");
  };

  const handleReview = () => {
    setView("review");
  };

  const handleFinishQuiz = (answers: string[]) => {
    setAnswerArr(answers);
    setView("result");
  };

  return (
    <>
      {view === "quiz" && <Quiz onFinish={handleFinishQuiz} />}
      {}{" "}
      {view === "result" && (
        <Result
          answerArr={answerArr}
          onRetake={handleRetakeQuiz}
          onReview={handleReview}
        />
      )}
      {view === "review" && (
        <Review answerArr={answerArr} onRetake={handleRetakeQuiz} />
      )}
    </>
  );
}

export default App;
