export default function History({ balance, onDeleteItems, totalBalance }) {
  return (
    <div>
      <h4>History:</h4>
      <ul className="list">
        {balance.map((balance) => (
          <li
            className={balance.amount < 0 ? "minus" : "plus"}
            key={balance.id}
            style={{ display: "flex" }}
          >
            <div style={{ minWidth: "100px" }}>
              {balance.description}: {balance.amount}€
            </div>
            <div style={{ marginLeft: "auto", minWidth: "60px" }}>
              {balance.time}
            </div>
            <button
              onClick={() =>
                totalBalance >= balance.amount && onDeleteItems(balance.id)
              }
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
