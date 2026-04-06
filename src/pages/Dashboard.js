import React from "react";
import { transactions } from "../data";
import Topbar from "../Components/Topbar";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale);

function Dashboard() {

  let total = 0;
  let income = 0;
  let expense = 0;

  transactions.forEach((t) => {
    total += t.amount;
    if (t.type === "income") income += t.amount;
    else expense += Math.abs(t.amount);
  });

  return (
    <div className="main">

      <Topbar title="Dashboard" />

      <h2>Dashboard</h2>

      <div className="cards">

        <div className="card total">
          <i className="fas fa-coins"></i>
          <div>
            <h3>₹{total}</h3>
            <span>Total</span>
          </div>
        </div>

        <div className="card income">
          <i className="fas fa-arrow-down"></i>
          <div>
            <h3>₹{income}</h3>
            <span>Income</span>
          </div>
        </div>

        <div className="card expense">
          <i className="fas fa-arrow-up"></i>
          <div>
            <h3>₹{expense}</h3>
            <span>Expense</span>
          </div>
        </div>

      </div>

      <h3>Recent Transactions</h3>
      <div className="table-section">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((t, index) => (
              <tr key={index}>
                <td>{t.date}</td>
                <td>₹{t.amount}</td>
                <td>{t.category}</td>
                <td>{t.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ width: "400px", marginTop: "20px" }}>
        <Bar
          data={{
            labels: ["Income", "Expense"],
            datasets: [
              {
                label: "Amount",
                data: [income, expense]
              }
            ]
          }}
        />
      </div>

    </div>
  );
}

export default Dashboard;