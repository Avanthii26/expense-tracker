import React, { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title || !amount || !date) {
      setMessage("⚠️ Please fill all fields!");
      return;
    }

    onAddExpense({ title, amount: +amount, date });

    setTitle("");
    setAmount("");
    setDate("");

    setMessage("✅ Expense added successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="card shadow-sm p-4 mb-4">
      <h5 className="card-title mb-3 text-center">Add Expense</h5>

      {message && <div className="alert alert-info text-center">{message}</div>}

      <form onSubmit={submitHandler} className="row g-3 align-items-center">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Expense Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="col-md-2 d-grid">
          <button type="submit" className="btn btn-primary">
            Add
          </button>
        </div>
      </form>
    </div>
  );
}

export default ExpenseForm;
