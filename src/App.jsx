import { useEffect, useMemo, useState } from "react";
import {
  FaWallet,
  FaMoneyBillWave,
  FaChartPie,
} from "react-icons/fa";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseChart from "./components/ExpenseChart";
import FilterBar from "./components/FilterBar";

function App() {
  // Load expenses from localStorage on first render
  const [expenses, setExpenses] = useState(() => {
    try {
      const savedExpenses = localStorage.getItem("expenses");

      return savedExpenses ? JSON.parse(savedExpenses) : [];
    } catch (error) {
      console.error("Error loading expenses:", error);
      return [];
    }
  });

  const [categoryFilter, setCategoryFilter] =
    useState("All");

  const [sortType, setSortType] = useState("recent");

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );

    console.log("Saved:", expenses);
  }, [expenses]);

  // Add Expense
  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now(),
      amount: Number(expense.amount),
    };

    setExpenses((prev) => [newExpense, ...prev]);
  };

  // Delete Expense
  const deleteExpense = (id) => {
    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    );
  };

  // Filter + Sort Expenses
  const filteredExpenses = useMemo(() => {
    let updatedExpenses =
      categoryFilter === "All"
        ? [...expenses]
        : expenses.filter(
            (expense) =>
              expense.category === categoryFilter
          );

    if (sortType === "highest") {
      updatedExpenses.sort(
        (a, b) => b.amount - a.amount
      );
    } else {
      updatedExpenses.sort(
        (a, b) =>
          new Date(b.date) - new Date(a.date)
      );
    }

    return updatedExpenses;
  }, [expenses, categoryFilter, sortType]);

  // Dashboard Stats
  const totalExpenses = expenses.reduce(
    (acc, item) => acc + item.amount,
    0
  );

  const totalTransactions = expenses.length;

  const categories = [
    "Food",
    "Travel",
    "Bills",
    "Others",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-pink-100 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-gray-800">
            Smart Expense Tracker
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Track, analyze and manage your expenses
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">

          {/* Total Expenses */}
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl p-6 hover:scale-105 transition duration-300">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-4 rounded-2xl">
                <FaWallet className="text-3xl text-indigo-600" />
              </div>

              <div>
                <h2 className="text-gray-500">
                  Total Expenses
                </h2>

                <p className="text-3xl font-bold text-gray-800">
                  ₹{totalExpenses}
                </p>
              </div>
            </div>
          </div>

          {/* Transactions */}
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl p-6 hover:scale-105 transition duration-300">
            <div className="flex items-center gap-4">
              <div className="bg-pink-100 p-4 rounded-2xl">
                <FaMoneyBillWave className="text-3xl text-pink-600" />
              </div>

              <div>
                <h2 className="text-gray-500">
                  Transactions
                </h2>

                <p className="text-3xl font-bold text-gray-800">
                  {totalTransactions}
                </p>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl p-6 hover:scale-105 transition duration-300">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-4 rounded-2xl">
                <FaChartPie className="text-3xl text-green-600" />
              </div>

              <div>
                <h2 className="text-gray-500">
                  Categories
                </h2>

                <p className="text-3xl font-bold text-gray-800">
                  {categories.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Expense Form */}
        <div className="mb-8">
          <ExpenseForm addExpense={addExpense} />
        </div>

        {/* Filter Bar */}
        <div className="mb-8">
          <FilterBar
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            sortType={sortType}
            setSortType={setSortType}
          />
        </div>

        {/* Chart + Expense List */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Chart */}
          <ExpenseChart expenses={expenses} />

          {/* Expense List */}
          <ExpenseList
            expenses={filteredExpenses}
            deleteExpense={deleteExpense}
          />
        </div>
      </div>
    </div>
  );
}

export default App;