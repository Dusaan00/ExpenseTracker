export default function Overview({ onGetExpense, onGetIncome }) {
  const expense = onGetExpense();
  const income = onGetIncome();

  return (
    <div className="inc-exp-container">
      <div>
        <span className="money plus">
          Income <br />
        </span>
        <span className="money plus"> {income}€ </span>
      </div>
      <div>
        <span className="money minus">
          Expense <br />
        </span>
        <span className="money minus"> {expense}€ </span>
      </div>
    </div>
  );
}
