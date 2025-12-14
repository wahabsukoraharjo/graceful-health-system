import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { time: "06:00", patients: 12 },
  { time: "08:00", patients: 45 },
  { time: "10:00", patients: 78 },
  { time: "12:00", patients: 65 },
  { time: "14:00", patients: 82 },
  { time: "16:00", patients: 58 },
  { time: "18:00", patients: 35 },
  { time: "20:00", patients: 22 },
];

export function ActivityChart() {
  return (
    <div className="medical-card p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Aktivitas Harian
        </h3>
        <p className="text-sm text-muted-foreground">
          Jumlah kunjungan pasien per jam
        </p>
      </div>
      <div className="h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(199 89% 48%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(199 89% 48%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(214 20% 90%)"
              vertical={false}
            />
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(215 15% 45%)", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(215 15% 45%)", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0 0% 100%)",
                border: "1px solid hsl(214 20% 90%)",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px hsl(215 25% 15% / 0.1)",
              }}
              labelStyle={{ color: "hsl(215 25% 15%)", fontWeight: 600 }}
            />
            <Area
              type="monotone"
              dataKey="patients"
              stroke="hsl(199 89% 48%)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorPatients)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
