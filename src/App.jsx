import { useState } from "react";

const Button = ({ onClick, text }) => (
  <button onClick={onClick}> {text}</button>
);

const Display = ({ feedbackType, value }) => (
  <p>
    {feedbackType} {value}
  </p>
);

const App = () => {
  const [feedBack, setFeedBack] = useState({ good: 0, neutral: 0, bad: 0 });

  const handleGoodButton = () =>
    setFeedBack({ ...feedBack, good: feedBack.good + 1 });
  const handleBadButton = () =>
    setFeedBack({ ...feedBack, bad: feedBack.bad + 1 });
  const handleNeutralButton = () =>
    setFeedBack({ ...feedBack, neutral: feedBack.neutral + 1 });

  return (
    <div>
      <h1>Give Feedback</h1>
      <Button onClick={handleGoodButton} text={"Good"} />
      <Button onClick={handleNeutralButton} text={"Neutral"} />
      <Button onClick={handleBadButton} text={"Bad"} />
      <Display feedbackType={"Good"} value={feedBack.good} />
      <Display feedbackType={"Bad"} value={feedBack.bad} />
      <Display feedbackType={"Neutral"} value={feedBack.neutral} />
    </div>
  );
};

export default App;
