import { useState } from "react";
import { QuestionData } from "./Data";
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const checkAnswer = (option) => {
    if (option === QuestionData[current].answer) {
      setScore(score + 1);
    }

    if (current === QuestionData.length - 1) {
      setShowResult(true);
    } else {
      setCurrent(current + 1);
    }
  };

  return (
    <Box style={{ width: 400, padding: 20 }}  component="section" sx={{ p: 2, border: '1px dashed grey', m: "auto", mt: 4  }}>
      {showResult ? (
        <>
          <div>
            <h2>Your Score: {score} / {QuestionData.length}</h2>
            <h3>thanks you so much</h3>
          </div>
        </>
      ) : (
        <>
          <h3>{QuestionData[current].question}</h3>

          {QuestionData[current].options.map((option) => (
            <Button
              key={option}
              onClick={() => checkAnswer(option)}
              style={{ display: "block", margin: "10px 0", padding: "10px" }}
              variant="contained"
              sx={{ width: 500, maxWidth: '100%' }}
            >
              {option}
            </Button>
          ))}

          <p>Question {current + 1} of {QuestionData.length}</p>
        </>
      )}
    </Box>
  );
}

export default Quiz;
