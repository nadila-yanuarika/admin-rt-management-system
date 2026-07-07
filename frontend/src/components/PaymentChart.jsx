import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";

function CustomTooltip({
    active,
    payload,
    label,
}) {
    if (!active || !payload || !payload.length) {
        return null;
    }

    return (
        <div className="bg-white rounded-[20px] shadow-xl px-4 py-3 border border-gray-100">
            <p className="text-[16px] mb-3">{label}</p>

            <p className="text-blue-600 text-[15px]">
                income : Rp{" "}
                {payload[0]?.value.toLocaleString("id-ID")}
            </p>

            <p className="text-red-500 text-[15px] mt-2">
                expense : Rp{" "}
                {payload[1]?.value.toLocaleString("id-ID")}
            </p>
        </div>
    );
}

export default function PaymentChart({
    data,
}) {
    return (
        <div className="bg-white rounded-[30px] border border-gray-100 p-8 h-125 shadow-sm">
            <h2 className="text-[16px] font-semibold">
                Pemasukan vs Pengeluaran
            </h2>

            <p className="text-[13px] text-gray-500 mt-1">
                Ringkasan 12 bulan terakhir
            </p>

            <div className="h-90 mt-7">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{
                            top: 10,
                            right: 10,
                            left: -10,
                            bottom: 0,
                        }}
                    >
                        <defs>
                            <linearGradient
                                id="incomeGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#1d82e9"
                                    stopOpacity={0.18}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#1d82e9"
                                    stopOpacity={0.05}
                                />
                            </linearGradient>

                            <linearGradient
                                id="expenseGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#ff4d5b"
                                    stopOpacity={0.15}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#ff4d5b"
                                    stopOpacity={0.04}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            stroke="#e2e8f0"
                            strokeDasharray="4 4"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "#64748b",
                                fontSize: 14,
                            }}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "#64748b",
                                fontSize: 14,
                            }}
                            tickFormatter={(value) => {
                                if (value === 0) return "0M";
                                return `${value / 1000000}M`;
                            }}
                        />

                        <Tooltip
                            cursor={{
                                stroke: "#cbd5e1",
                                strokeWidth: 1,
                            }}
                            content={<CustomTooltip />}
                        />

                        <Legend
                            iconType="circle"
                            wrapperStyle={{
                                fontSize: "14px",
                                paddingTop: "15px",
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="income"
                            name="income"
                            stroke="#1d82e9"
                            strokeWidth={2}
                            fill="url(#incomeGradient)"
                            activeDot={{
                                r: 6,
                                fill: "#1d82e9",
                                stroke: "#fff",
                                strokeWidth: 3,
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="expense"
                            name="expense"
                            stroke="#ff4d5b"
                            strokeWidth={2}
                            fill="url(#expenseGradient)"
                            activeDot={{
                                r: 6,
                                fill: "#ff4d5b",
                                stroke: "#fff",
                                strokeWidth: 3,
                            }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}