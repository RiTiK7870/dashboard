import React, { useState } from "react";
import { transactions as initialData } from "../data";
import Topbar from "../Components/Topbar";

function Transactions() {

  const [transactions, setTransactions] = useState(initialData);

  const handleDelete = (index) => {
    const updated = transactions.filter((_, i) => i !== index);
    setTransactions(updated);
  };

  const handleEdit = (index) => {
    const updated = [...transactions];
    updated[index].category = prompt("Enter new category:", updated[index].category);
    setTransactions(updated);
  };

  return (
    <div className="main">

    <Topbar title="Dashboard" />

      <h2>Transactions</h2>

      <button className="btn" onClick={() => alert("Add form bana sakte ho next step me")}>
        + Add Transaction
      </button>

      <table>

        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((t, index) => (
            <tr key={index}>
              <td>{t.date}</td>
              <td>₹{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
              <td>
                <button className="btn" onClick={() => handleEdit(index)}>Edit</button>
                <button className="btn" onClick={() => handleDelete(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default Transactions;