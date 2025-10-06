import React from "react";

function ExpenseItem({ expense, onDelete }) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <strong>{expense.title}</strong> - ₹{expense.amount}
        <div className="text-muted small">
          {new Date(expense.date).toLocaleDateString()}
        </div>
      </div>
      <button className="btn btn-danger btn-sm" onClick={() => onDelete(expense.id)}>
        ❌
      </button>
    </li>
  );
}

export default ExpenseItem;
