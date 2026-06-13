"use client";

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/**
 * Fréquence cardiaque par jour : barres min/max + ligne moyenne.
 * @param {{ data: { day, min, max, average }[] }} props
 */
export default function HeartRateChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <ComposedChart data={data}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="day" axisLine={false} tickLine={false} />
        <YAxis domain={[120, "dataMax + 10"]} axisLine={false} tickLine={false} />
        <Tooltip />
        <Legend />
        <Bar dataKey="min" name="Min" fill="#ffc9b8" radius={[10, 10, 10, 10]} barSize={10} />
        <Bar dataKey="max" name="Max" fill="#fb4f1d" radius={[10, 10, 10, 10]} barSize={10} />
        <Line type="monotone" dataKey="average" name="Moyenne" stroke="#1c2bff" strokeWidth={2} dot={{ r: 3 }} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}