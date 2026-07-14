import { useEffect, useState } from "react";
import Overview from "./Overview";
import History from "./History";
import FormAddTransaction from "./FormAddTransaction";

const STORAGE_KEY = "expense-tracker-transactions";

function loadTransactions(initialBudget) {
  try {
    const savedTransactions = localStorage.getItem(STORAGE_KEY);
    return savedTransactions ? JSON.parse(savedTransactions) : initialBudget;
  } catch {
    return initialBudget;
  }
}

export default function Balance({ initialBudget }) {
  const [balance, setBalance] = useState(() => loadTransactions(initialBudget));
  const [type, setType] = useState("Income");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(balance));
  }, [balance]);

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
    0,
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
    setBalance((items) => {
      const transactionToDelete = items.find((item) => item.id === id);

      if (!transactionToDelete) return items;

      const currentTotal = items.reduce(
        (total, transaction) => total + transaction.amount,
        0
      );
      const totalAfterDelete = currentTotal - transactionToDelete.amount;

      if (totalAfterDelete < 0) return items;

      return items.filter((item) => item.id !== id);
    });
  }

  function canDeleteTransaction(transaction) {
    return totalBalance - transaction.amount >= 0;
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
        onCanDeleteTransaction={canDeleteTransaction}
        onDeleteItems={handleDeleteItems}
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
