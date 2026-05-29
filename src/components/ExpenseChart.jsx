import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ExpenseChart({ expenses }) {
  const data = [
    {
      name: "Food",
      value: expenses
        .filter((e) => e.category === "Food")
        .reduce((a, b) => a + b.amount, 0),
    },
    {
      name: "Travel",
      value: expenses
        .filter((e) => e.category === "Travel")
        .reduce((a, b) => a + b.amount, 0),
    },
    {
      name: "Bills",
      value: expenses
        .filter((e) => e.category === "Bills")
        .reduce((a, b) => a + b.amount, 0),
    },
    {
      name: "Others",
      value: expenses
        .filter((e) => e.category === "Others")
        .reduce((a, b) => a + b.amount, 0),
    },
  ];

  const COLORS = [
    "#6366F1",
    "#EC4899",
    "#10B981",
    "#F59E0B",
  ];

  return (
    <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-4">
        Expense Analytics
      </h2>

      <div className="h-[400px]">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              outerRadius={130}
              label
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ExpenseChart;