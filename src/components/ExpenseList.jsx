function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl p-6 h-[500px] overflow-y-auto">
      <h2 className="text-2xl font-bold mb-4">
        Recent Expenses
      </h2>

      {expenses.length === 0 ? (
        <p className="text-gray-500">No expenses found.</p>
      ) : (
        expenses.map((expense) => (
          <div
            key={expense.id}
            className="flex justify-between items-center bg-white rounded-2xl p-4 mb-4 shadow hover:shadow-lg transition"
          >
            <div>
              <h3 className="font-bold text-lg">
                {expense.note || "Expense"}
              </h3>

              <div className="flex gap-2 mt-2">
                <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm">
                  {expense.category}
                </span>

                <span className="text-gray-400 text-sm">
                  {expense.date}
                </span>
              </div>
            </div>

            <div className="text-right">
              <p className="text-2xl font-bold text-gray-700">
                ₹{expense.amount}
              </p>

              <button
                onClick={() => deleteExpense(expense.id)}
                className="text-red-500 mt-2 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ExpenseList;