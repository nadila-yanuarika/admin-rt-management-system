import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from "recharts";

function CustomTooltip({
    active,
    payload,
    label,
}) {
    if (
        active &&
        payload &&
        payload.length
    ) {
        return (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-lg px-5 py-4">
                <p className="font-medium text-slate-900 mb-3">
                    {label}
                </p>

                <p className="text-blue-600">
                    Pemasukan : Rp{" "}
                    {payload[0].value.toLocaleString(
                        "id-ID"
                    )}
                </p>

                <p className="text-red-500 mt-2">
                    Pengeluaran : Rp{" "}
                    {payload[1].value.toLocaleString(
                        "id-ID"
                    )}
                </p>
            </div>
        );
    }

    return null;
}

function CustomPieTooltip({
    active,
    payload,
}) {
    if (
        active &&
        payload &&
        payload.length
    ) {
        return (
            <div className="bg-white border border-slate-200 shadow-lg rounded-3xl px-5 py-4">
                <p className="font-medium">
                    {payload[0].name} : Rp{" "}
                    {payload[0].value.toLocaleString(
                        "id-ID"
                    )}
                </p>
            </div>
        );
    }

    return null;
}

export default function ReportCharts({
    incomeExpense,
    categoryData,
}) {
    const colors = [
        "#1D7DD3",
        "#0EA5B7",
        "#39B46B",
        "#E7A12E",
        "#F0475B",
        "#9333EA",
    ];

    return (
        <div className="grid grid-cols-[2fr_1fr] gap-5 mt-6">
            <div className="bg-white rounded-4xl border border-slate-200 p-7">
                <h2 className="text-[16px] font-semibold">
                    Pemasukan vs Pengeluaran
                    Tahunan
                </h2>

                <p className="text-[13px] text-gray-500 mt-1">
                    Rincian bulanan
                </p>

                <div className="h-97.5 mt-7">
                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >
                        <BarChart
                            data={incomeExpense}
                        >
                            <CartesianGrid
                                strokeDasharray="4 4"
                                vertical={false}
                                stroke="#dbeafe"
                            />

                            <XAxis
                                dataKey="month"
                                tick={{
                                    fontSize: 16,
                                }}
                            />

                            <YAxis
                                tickFormatter={(v) =>
                                    `${(
                                        v / 1000000
                                    ).toFixed(
                                        2
                                    )}M`
                                }
                            />

                            <Tooltip
                                content={
                                    <CustomTooltip />
                                }
                            />

                            <Bar
                                dataKey="income"
                                fill="#1D7DD3"
                                radius={[
                                    10,
                                    10,
                                    0,
                                    0,
                                ]}
                            />

                            <Bar
                                dataKey="expense"
                                fill="#F0475B"
                                radius={[
                                    10,
                                    10,
                                    0,
                                    0,
                                ]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white rounded-4xl border border-slate-200 p-7">
                <h2 className="text-[16px] font-semibold">
                    Pengeluaran Berdasarkan Kategori
                </h2>

                <p className="text-[13px] text-gray-500 mt-1">
                    Distribusi ringkasan
                </p>

                <div className="h-62.5">
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={categoryData}
                                innerRadius={55}
                                outerRadius={90}
                                dataKey="value"
                                paddingAngle={2}
                            >
                                {categoryData.map(
                                    (
                                        entry,
                                        index
                                    ) => (
                                        <Cell
                                            key={
                                                index
                                            }
                                            fill={
                                                colors[
                                                index %
                                                colors.length
                                                ]
                                            }
                                        />
                                    )
                                )}
                            </Pie>

                            <Tooltip
                                content={
                                    <CustomPieTooltip />
                                }
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="space-y-4 mt-2">
                    {categoryData.map(
                        (
                            item,
                            index
                        ) => (
                            <div
                                key={item.name}
                                className="flex items-center justify-between"
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-3 h-3 rounded-full"
                                        style={{
                                            background:
                                                colors[
                                                index %
                                                colors.length
                                                ]
                                        }}
                                    />

                                    <p className="text-[13px] text-slate-600">
                                        {
                                            item.name
                                        }
                                    </p>
                                </div>

                                <p className="font-semibold text-[13px] text-slate-900">
                                    Rp{" "}
                                    {item.value.toLocaleString(
                                        "id-ID"
                                    )}
                                </p>
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}