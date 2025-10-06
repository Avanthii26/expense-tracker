import React, { useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import MonthlySummary from "./MonthlySummary";
import YearlySummary from "./YearlySummary";
import Register from "./Register";
import Login from "./Login";
function App() {
  const [expenses, setExpenses] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const addExpenseHandler = (expense) => {
    setExpenses([...expenses, { id: Date.now(), ...expense }]);
  };

  const deleteExpenseHandler = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const PrivateRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  return (
    <div className="container mt-4">
            {/* Title */}

      <h2 className="text-center mb-4 fw-bold">💰 Expense Tracker</h2>
      {/* Navigation */}

      <nav className="mb-4">
        <ul className="nav justify-content-center">
          {!isAuthenticated ? (
            <>
              <li className="nav-item">
                <Link to="/" className="nav-link btn btn-outline-primary me-2">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/register"
                  className="nav-link btn btn-outline-success me-2"
                >
                  Register
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/login"
                  className="nav-link btn btn-outline-info"
                >
                  Login
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link
                  to="/tracker"
                  className="nav-link btn btn-outline-primary me-2"
                >
                  Expense Tracker
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/monthly"
                  className="nav-link btn btn-outline-info me-2"
                >
                  Monthly Summary
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/yearly"
                  className="nav-link btn btn-outline-dark me-2"
                >
                  Yearly Summary
                </Link>
              </li>
              <li className="nav-item">
                <button
                  className="nav-link btn btn-outline-danger"
                  onClick={() => setIsAuthenticated(false)}
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route
          path="/login"
          element={<Login setIsAuthenticated={setIsAuthenticated} />}
        />

<Route
  path="/tracker"
  element={
    <PrivateRoute>
      <div>
        <ExpenseForm onAddExpense={addExpenseHandler} />

        <ExpenseList
          expenses={expenses}
          onDelete={deleteExpenseHandler}
        />
      </div>
    </PrivateRoute>
  }
/>

        <Route
          path="/monthly"
          element={
            <PrivateRoute>
              <MonthlySummary expenses={expenses} />
            </PrivateRoute>
          }
        />
        <Route
          path="/yearly"
          element={
            <PrivateRoute>
              <YearlySummary expenses={expenses} />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
