import { useState } from "react";
import Overview from "./Overview";
import History from "./History";
import FormAddTransaction from "./FormAddTransaction";

export default function Balance({ initialBudget }) {
  const [balance, setBalance] = useState(initialBudget);
  const [type, setType] = useState("Expense");

  function getCurrentTime() {
    const date = new Date();
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  }

  function handleAddTransaction(trans) {
    const time = getCurrentTime(); 
    const transactionWithTime = { ...trans, time }; 
    setBalance((transactions) => [...transactions, transactionWithTime]);
  }
  const totalBalance = balance.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );

  function getExpense(balance) {
    return balance
      .filter((trans) => trans.amount < 0)
      .reduce((total, trans) => total + trans.amount, 0);
  }

  function getIncome(balance) {
    return balance
      .filter((trans) => trans.amount > 0)
      .reduce((total, trans) => total + trans.amount, 0);
  }

  function handleDeleteItems(id) {
    setBalance((items) => items.filter((item) => item.id !== id));
  }

  return (
    <div>
      <h3>Your balance:</h3>
      <h4>{totalBalance}€</h4>
      <Overview
        onGetExpense={() => getExpense(balance)}
        onGetIncome={() => getIncome(balance)}
      />
      <History
        balance={balance}
        onDeleteItems={handleDeleteItems}
        totalBalance={totalBalance}
        onAddTransaction={handleAddTransaction}
      />
      <FormAddTransaction
        onAddTransaction={handleAddTransaction}
        type={type}
        setType={setType}
        totalBalance={totalBalance}
      />
    </div>
  );
}
