"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/**
 * Graphe en barres : total des kilomètres par semaine (S1 à S4).
 * @param {{ data: { label: string, km: number }[] }} props
 */
export default function WeeklyDistanceChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="label" axisLine={false} tickLine={false} />
        <YAxis axisLine={false} tickLine={false} />
        <Tooltip />
        <Bar dataKey="km" fill="#b8c0ff" radius={[10, 10, 10, 10]} barSize={18} />
      </BarChart>
    </ResponsiveContainer>
  );
}