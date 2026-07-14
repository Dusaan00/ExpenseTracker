import { useState } from "react";
import Balance from "./Balance";

const initialBudget = [];

function getDate() {
  const date = new Date();
  const dateString = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const timeString = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return `${dateString}, ${timeString}`;
}

export default function App() {
  const [curDate] = useState(getDate());

  return (
    <div className="App">
      <h1>Expense Tracker</h1>
      <p className="creator-credit">created by Dusan K</p>
      <br />
      <p>{curDate}</p>
      <Balance initialBudget={initialBudget} />
    </div>
  );
}
