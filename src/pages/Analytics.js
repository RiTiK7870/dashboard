import React from "react";
import { transactions } from "../data";
import Topbar from "../Components/Topbar";

import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function Analytics() {

  const categories = {};
  let totalExpense = 0;

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categories[t.category] = (categories[t.category] || 0) + Math.abs(t.amount);
      totalExpense += Math.abs(t.amount);
    }
  });

  const monthly = {};

  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", { month: "short" });
    monthly[month] = (monthly[month] || 0) + t.amount;
  });

  const sortedCategories = Object.entries(categories).sort((a, b) => b[1] - a[1]);
  const topCategory = sortedCategories[0]?.[0] || "N/A";

  return (
    <div className="main">

    <Topbar title="Dashboard" />

      <h2>Analytics</h2>

      <div className="cards">

        <div className="card">
          <h3>Top Spending</h3>
          <p>{topCategory}</p>
        </div>

        <div className="card expense">
          <h3>Total Expense</h3>
          <p>₹{totalExpense}</p>
        </div>

      </div>

      <div className="charts">

        <div className="chart-box">
          <h3>Spending Breakdown</h3>
          <Pie
            data={{
              labels: Object.keys(categories),
              datasets: [
                {
                  data: Object.values(categories),
                  backgroundColor: ["#22c55e", "#ef4444", "#3b82f6", "#f59e0b"]
                }
              ]
            }}
          />
        </div>

        <div className="chart-box">
          <h3>Monthly Trend</h3>
          <Bar
            data={{
              labels: Object.keys(monthly),
              datasets: [
                {
                  label: "Balance",
                  data: Object.values(monthly),
                  backgroundColor: "#3b82f6"
                }
              ]
            }}
          />
        </div>

      </div>

    </div>
  );
}

export default Analytics;