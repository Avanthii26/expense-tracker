import React from "react";

const Summary = ({ expenses }) => {
  const total = expenses.reduce((acc, e) => acc + e.amount, 0);

  const categoryTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  return (
    <div className="mb-4">
      <h3>💡 Summary</h3>
      <p><strong>Total Spent:</strong> ₹{total}</p>
      <ul>
        {Object.entries(categoryTotals).map(([cat, amt]) => (
          <li key={cat}>
            {cat}: ₹{amt}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Summary;
