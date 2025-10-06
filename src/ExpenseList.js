import React, { useState } from "react";

function ExpenseList({ expenses, onDelete }) {
  const [filterMonth, setFilterMonth] = useState("");
  const [filterYear, setFilterYear] = useState("");

  const filteredExpenses = expenses.filter((exp) => {
    const expDate = new Date(exp.date);
    const matchesMonth = filterMonth
      ? expDate.getMonth() + 1 === parseInt(filterMonth)
      : true;
    const matchesYear = filterYear
      ? expDate.getFullYear() === parseInt(filterYear)
      : true;
    return matchesMonth && matchesYear;
  });

  const totalAll = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalFiltered = filteredExpenses.reduce(
    (sum, exp) => sum + exp.amount,
    0
  );

  return (
    <div className="card shadow-sm p-4">
      <h5 className="card-title mb-3 text-center">📋 Expenses</h5>

      <div className="row g-3 mb-3">
        <div className="col-md-6">
          <select
            className="form-select"
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
          >
            <option value="">All Months</option>
            <option value="1">January</option>
            <option value="2">February</option>
            <option value="3">March</option>
            <option value="4">April</option>
            <option value="5">May</option>
            <option value="6">June</option>
            <option value="7">July</option>
            <option value="8">August</option>
            <option value="9">September</option>
            <option value="10">October</option>
            <option value="11">November</option>
            <option value="12">December</option>
          </select>
        </div>
        <div className="col-md-6">
          <input
            type="number"
            className="form-control"
            placeholder="Enter Year (e.g. 2025)"
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
          />
        </div>
      </div>

      <div className="alert alert-secondary text-center">
        💵 Total Expenses (All Time): <strong>₹{totalAll}</strong>
        <br />
        📅 Total (Filtered): <strong>₹{totalFiltered}</strong>
      </div>

      {filteredExpenses.length === 0 ? (
        <p className="text-center text-muted">No expenses found!</p>
      ) : (
        <ul className="list-group">
          {filteredExpenses.map((exp) => (
            <li
              key={exp.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{exp.title}</strong> — ₹{exp.amount} <br />
                <small className="text-muted">{exp.date}</small>
              </div>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDelete(exp.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ExpenseList;
