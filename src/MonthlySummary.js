import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

function MonthlySummary({ expenses }) {
  const years = [...new Set(expenses.map((e) => new Date(e.date).getFullYear()))];
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const grouped = expenses.reduce((acc, exp) => {
    const year = new Date(exp.date).getFullYear();
    const month = new Date(exp.date).toLocaleString("default", { month: "short" });
    acc[year] = acc[year] || {};
    acc[year][month] = (acc[year][month] || 0) + exp.amount;
    return acc;
  }, {});

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const chartData = {
    labels: months,
    datasets: [
      {
        label: `Expenses in ${selectedYear}`,
        data: months.map((m) => grouped[selectedYear]?.[m] || 0),
        backgroundColor: "rgba(54, 162, 235, 0.6)",
      },
    ],
  };

  return (
    <div>
      <h3>📊 Monthly Summary</h3>
      <select className="form-select w-25 mb-3" value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))}>
        {years.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>
      <Bar data={chartData} />
    </div>
  );
}

export default MonthlySummary;
