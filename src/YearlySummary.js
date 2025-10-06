import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

function YearlySummary({ expenses }) {
  const grouped = expenses.reduce((acc, exp) => {
    const year = new Date(exp.date).getFullYear();
    acc[year] = (acc[year] || 0) + exp.amount;
    return acc;
  }, {});

  const years = Object.keys(grouped).sort();

  const chartData = {
    labels: years,
    datasets: [
      {
        label: "Yearly Expenses",
        data: years.map((y) => grouped[y]),
        backgroundColor: "rgba(153,102,255,0.6)",
      },
    ],
  };

  return (
    <div>
      <h3>📆 Yearly Summary</h3>
      <Bar data={chartData} />
    </div>
  );
}

export default YearlySummary;
