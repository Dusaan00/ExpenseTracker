import { useState } from "react";
import Balance from "./Balance";

const initialBudget = [];

function getDate() {
  const date = new Date();
  const dateString = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
  });
  const day = date.getDate();

  return `It's ${date.getHours().toString().padStart(2, "0")}:${date
    .getMinutes()
    .toString()
    .padStart(2, "0")}, ${day}${
    day === 1 || 21 || 31
      ? "st"
      : day === 2 || 22
      ? "nd"
      : day === 3 || 23
      ? "rd"
      : "th"
  } ${dateString}, ${date.getFullYear()}.`;
}

export default function App() {
  const [curDate, setCurDate] = useState(getDate());

  return (
    <div className="App">
      <h1>Expense Tracker</h1> <br />
      <p>{curDate}</p>
      <Balance initialBudget={initialBudget} />
    </div>
  );
}
