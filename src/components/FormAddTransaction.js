import { useState } from "react";

export default function FormAddTransaction({
  onAddTransaction,
  type,
  setType,
  totalBalance,
}) {
  const [showForm, setShowForm] = useState(false);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [expenseValid, setExpenseValid] = useState(true);

  function ttogle() {
    setShowForm((showForm) => !showForm);
    setExpenseValid(true);
    setDescription("");
    setAmount("");
    setType("Expense");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!description || !amount) return;

    const id = crypto.randomUUID();
    const transAmount = type === "Expense" ? -Number(amount) : +Number(amount);

    if (description.length > 12) return;
    if (amount > 100000) return;

    if (totalBalance + transAmount < 0) {
      setExpenseValid(false);
      setDescription("");
      setAmount("");
      setShowForm(false);
      return;
    }

    const newTransaction = {
      id,
      description,
      amount: transAmount,
    };

    onAddTransaction(newTransaction);
    setType("Expense");
    setDescription("");
    setAmount("");
    setShowForm(false);
  }

  return (
    <div>
      <button className={!showForm ? "btn" : "btn-close"} onClick={ttogle}>
        {!showForm ? "Add new transaction" : "Close"}
      </button>
      {showForm && (
        <form onSubmit={handleSubmit}>
          <div className="form-control">
            <div className="select-container">
              <label className="llabel">Type</label>
              <select
                className="select"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Expense">Expense</option>
                <option value="Income">Income</option>
              </select>
            </div>
          </div>
          <div className="form-control">
            <label>Amount</label>
            <input
              type="text"
              value={isNaN(amount) ? 0 : amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
          </div>
          <div>
            <label>Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <button className="btn">Add transaction.</button>
        </form>
      )}
      {!expenseValid && (
        <p className="warning">
          The expense has been denied due to insufficient funds.
        </p>
      )}
      {description.length > 12 && (
        <p className="warning">Use max 12 letters for description!</p>
      )}
      {type === "Income" && amount > 100000 && (
        <p className="warning">Maximum Deposit of 100000€ allowed!</p>
      )}
      {type === "Expense" && amount > 100000 && (
        <p className="warning">Maximum Expense of 100000€ allowed!</p>
      )}
    </div>
  );
}
