function SummaryCards({ expenses }) {
  const total = expenses.reduce((acc, item) => acc + item.amount, 0);

  const food = expenses
    .filter((e) => e.category === "Food")
    .reduce((acc, item) => acc + item.amount, 0);

  const travel = expenses
    .filter((e) => e.category === "Travel")
    .reduce((acc, item) => acc + item.amount, 0);

  return (
    <div className="grid md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-5 rounded-xl shadow">
        <h3>Total Spending</h3>
        <p className="text-2xl font-bold">₹{total}</p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h3>Food</h3>
        <p className="text-2xl font-bold">₹{food}</p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h3>Travel</h3>
        <p className="text-2xl font-bold">₹{travel}</p>
      </div>
    </div>
  );
}

export default SummaryCards;