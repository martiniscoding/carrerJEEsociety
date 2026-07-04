"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const TOOLTIP_STYLE = {
  backgroundColor: "#171717",
  border: "1px solid #2B2B2B",
  borderRadius: "10px",
  color: "#fff",
  fontSize: "13px",
};

export interface StatusDatum {
  name: string;
  value: number;
  color: string;
}

export function StatusBreakdownChart({ data }: { data: StatusDatum[] }) {
  const hasData = data.some((d) => d.value > 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Applications by Status</CardTitle>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={3}
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <EmptyChartState />
        )}
        <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {data.map((entry) => (
            <div key={entry.name} className="flex items-center gap-1.5 text-xs text-muted">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
              {entry.name} ({entry.value})
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export interface RoleDatum {
  name: string;
  value: number;
}

export function RoleBreakdownChart({ data }: { data: RoleDatum[] }) {
  const hasData = data.some((d) => d.value > 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Applications by Role</CardTitle>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} layout="vertical" margin={{ left: 16, right: 16 }}>
              <CartesianGrid horizontal={false} stroke="#2B2B2B" />
              <XAxis type="number" stroke="#A1A1A1" fontSize={12} allowDecimals={false} />
              <YAxis
                type="category"
                dataKey="name"
                stroke="#A1A1A1"
                fontSize={11}
                width={140}
                tickLine={false}
              />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
              <Bar dataKey="value" fill="#E63946" radius={[0, 6, 6, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <EmptyChartState />
        )}
      </CardContent>
    </Card>
  );
}

export interface TrendDatum {
  date: string;
  count: number;
}

export function TrendChart({ data }: { data: TrendDatum[] }) {
  const hasData = data.some((d) => d.count > 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Applications — Last 14 Days</CardTitle>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={data} margin={{ left: -16, right: 16 }}>
              <defs>
                <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E63946" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#E63946" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#2B2B2B" />
              <XAxis dataKey="date" stroke="#A1A1A1" fontSize={11} tickLine={false} />
              <YAxis stroke="#A1A1A1" fontSize={11} allowDecimals={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#E63946"
                strokeWidth={2}
                fill="url(#trendGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <EmptyChartState />
        )}
      </CardContent>
    </Card>
  );
}

function EmptyChartState() {
  return (
    <div className="flex h-[240px] flex-col items-center justify-center gap-2 text-center">
      <p className="text-sm text-muted">No data yet</p>
      <p className="text-xs text-muted/60">Applications will appear here once submitted.</p>
    </div>
  );
}
