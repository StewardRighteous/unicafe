import { useState } from "react";

const Button = ({ onClick, text }) => (
  <button onClick={onClick}> {text}</button>
);

const StatisticLine = ({ feedbackType, value }) => (
  <tr>
    <td key={feedbackType}>{feedbackType}</td>
    <td key={value}>{value}</td>
  </tr>
);

const Statistics = ({ feedBack }) => {
  const totalFeedback = () => feedBack.bad + feedBack.good + feedBack.neutral;
  const getAverage = () =>
    (feedBack.good * 1 + feedBack.bad * -1 + feedBack.neutral * 0) /
    totalFeedback();
  const positivePercentage = () => (feedBack.good / totalFeedback()) * 100;

  if (feedBack.good === 0 && feedBack.bad === 0 && feedBack.neutral === 0)
    return <p>No feedback given</p>;

  return (
    <div>
      <h1>Statistics</h1>
      <table>
        <tbody>
          <StatisticLine feedbackType={"Good"} value={feedBack.good} />
          <StatisticLine feedbackType={"Bad"} value={feedBack.bad} />
          <StatisticLine feedbackType={"Neutral"} value={feedBack.neutral} />
          <StatisticLine feedbackType={"All"} value={totalFeedback()} />
          <StatisticLine feedbackType={"Average"} value={getAverage()} />
          <StatisticLine
            feedbackType={"Positive"}
            value={`${positivePercentage()} %`}
          />
        </tbody>
      </table>
    </div>
  );
};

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
      <Statistics feedBack={feedBack} />
    </div>
  );
};

export default App;
