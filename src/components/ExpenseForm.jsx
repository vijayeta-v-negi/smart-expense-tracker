import { useState } from "react";

function ExpenseForm({ addExpense }) {
  const [formData, setFormData] = useState({
    amount: "",
    category: "Food",
    date: "",
    note: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    addExpense({
      ...formData,
      id: Date.now(),
      amount: Number(formData.amount),
    });

    setFormData({
      amount: "",
      category: "Food",
      date: "",
      note: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/70 backdrop-blur-lg shadow-xl rounded-3xl p-6 grid md:grid-cols-4 gap-4"
    >
      <input
        type="number"
        placeholder="Amount"
        className="p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-400"
        value={formData.amount}
        onChange={(e) =>
          setFormData({ ...formData, amount: e.target.value })
        }
        required
      />

      <select
        className="p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-400"
        value={formData.category}
        onChange={(e) =>
          setFormData({ ...formData, category: e.target.value })
        }
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Others</option>
      </select>

      <input
        type="date"
        className="p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-400"
        value={formData.date}
        onChange={(e) =>
          setFormData({ ...formData, date: e.target.value })
        }
        required
      />

      <input
        type="text"
        placeholder="Note"
        className="p-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-400"
        value={formData.note}
        onChange={(e) =>
          setFormData({ ...formData, note: e.target.value })
        }
      />

      <button className="col-span-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition">
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;