import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#0088FE", "#FF8042", "#FFBB28", "#00C49F"];

const ExpenseChart = ({ expenses }) => {
  const data = expenses.reduce((acc, exp) => {
    const found = acc.find((e) => e.name === exp.category);
    if (found) found.value += parseFloat(exp.amount);
    else acc.push({ name: exp.category, value: parseFloat(exp.amount) });
    return acc;
  }, []);

  return (
    <PieChart width={400} height={300}>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        outerRadius={100}
        dataKey="value"
        label
      >
        {data.map((_, i) => (
          <Cell key={i} fill={COLORS[i % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
};

export default ExpenseChart;
