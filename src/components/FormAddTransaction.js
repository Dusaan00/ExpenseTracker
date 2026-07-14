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
  const [validationMessage, setValidationMessage] = useState("");

  const isWithdrawal = type === "Expense";
  const transactionTypeLabel = isWithdrawal ? "withdrawal" : "deposit";

  function ttogle() {
    setShowForm((showForm) => !showForm);
    setExpenseValid(true);
    setValidationMessage("");
    setDescription("");
    setAmount("");
    setType("Income");
  }

  function handleTypeChange(e) {
    setType(e.target.value);
    setExpenseValid(true);
    setValidationMessage("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedDescription = description.trim();
    const amountValue = Number(amount);
    const descriptionHasOnlySpaces = description.length > 0 && !trimmedDescription;

    setExpenseValid(true);
    setValidationMessage("");

    if (isWithdrawal && !description) {
      setValidationMessage("Withdrawal description is missing!");
      return;
    }

    if (descriptionHasOnlySpaces) {
      setValidationMessage("Description is incorrectly formatted.");
      return;
    }

    const id = crypto.randomUUID();
    const transAmount = type === "Expense" ? -amountValue : amountValue;

    if (trimmedDescription.length > 12) return;

    if (!amount || Number.isNaN(amountValue) || amountValue <= 0 || amountValue > 100000) {
      setValidationMessage(`The ${transactionTypeLabel} amount is incorrect.`);
      return;
    }

    if (totalBalance + transAmount < 0) {
      setExpenseValid(false);
      return;
    }

    const newTransaction = {
      id,
      description: trimmedDescription,
      amount: transAmount,
    };

    onAddTransaction(newTransaction);
    setType("Income");
    setDescription("");
    setAmount("");
    setValidationMessage("");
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
                onChange={handleTypeChange}
              >
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
              </select>
            </div>
          </div>
          <div className="form-control">
            <label>Amount</label>
            <input
              type="number"
              min="0.01"
              max="100000"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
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
      {validationMessage && <p className="warning">{validationMessage}</p>}
      {description.trim().length > 12 && (
        <p className="warning">Use max 12 letters for description!</p>
      )}
      {Number(amount) < 0 && (
        <p className="warning">Amount must be a positive number!</p>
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
