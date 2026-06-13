"use client";

import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts";

/**
 * Donut : courses réalisées vs objectif hebdomadaire.
 * @param {{ done: number, goal: number }} props
 */
export default function GoalDonutChart({ done, goal }) {
  const remaining = Math.max(goal - done, 0);
  const data = [
    { name: `${done} réalisées`, value: done },
    { name: `${remaining} restants`, value: remaining },
  ];
  const COLORS = ["#1c2bff", "#b8c0ff"];

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          innerRadius={60}
          outerRadius={90}
          startAngle={90}
          endAngle={-270}
          paddingAngle={2}
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
