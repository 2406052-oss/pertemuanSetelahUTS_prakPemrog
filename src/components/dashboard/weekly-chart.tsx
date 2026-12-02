"use client";

import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface ProductivityPoint {
  label: string;
  date: string;
  minutes: number;
  completed: number;
}

export function WeeklyChart({ data }: { data: ProductivityPoint[] }) {
  return (
    <div className="h-[248px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
          <defs>
            <linearGradient id="minutesGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 4" />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            dy={8}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
            width={44}
          />
          <Tooltip
            cursor={{ fill: "var(--muted)", opacity: 0.5 }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              const point = payload[0].payload as ProductivityPoint;
              return (
                <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-lg">
                  <p className="text-xs font-semibold text-foreground">
                    {label} · {point.date}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {point.minutes} menit belajar
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {point.completed} tugas selesai
                  </p>
                </div>
              );
            }}
          />
          <Bar
            dataKey="completed"
            name="Tugas"
            fill="#a5b4fc"
            radius={[4, 4, 0, 0]}
            barSize={12}
            stackId="tasks"
          />
          <Area
            type="monotone"
            dataKey="minutes"
            name="Menit belajar"
            stroke="#4f46e5"
            strokeWidth={2}
            fill="url(#minutesGradient)"
            dot={{ r: 2.5, fill: "#4f46e5", strokeWidth: 0 }}
            activeDot={{ r: 4, strokeWidth: 2, stroke: "var(--card)" }}
            animationDuration={700}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
