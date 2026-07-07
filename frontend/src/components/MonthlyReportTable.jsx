export default function MonthlyReportTable({
    monthlyData,
}) {
    return (
        <div className="bg-white border border-slate-200 rounded-4xl p-7 mt-6 shadow-sm">
            <h2 className="text-[16px] font-semibold">
                Laporan Detail Bulanan
            </h2>

            <p className="text-[13px] text-gray-500 mt-1">
                Pemasukan, pengeluaran, dan saldo per bulan
            </p>

            <table className="w-full mt-8">
                <thead>
                    <tr className="text-slate-500 text-[13px] uppercase tracking-[1px]">
                        <th className="text-left pb-5 font-semibold">
                            Bulan
                        </th>

                        <th className="text-left pb-5 font-semibold">
                            Pemasukan
                        </th>

                        <th className="text-left pb-5 font-semibold">
                            Pengeluaran
                        </th>

                        <th className="text-left pb-5 font-semibold">
                            Saldo
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {monthlyData.map((item) => {
                        return (
                            <tr
                                key={item.month}
                                className="border-t border-slate-100 hover:bg-slate-50 transition"
                            >
                                <td className="py-7 font-semibold text-[16px] text-slate-900">
                                    {item.month}
                                </td>

                                <td className="py-7 text-[16px] text-emerald-600">
                                    Rp{" "}
                                    {Number(
                                        item.income
                                    ).toLocaleString(
                                        "id-ID"
                                    )}
                                </td>

                                <td className="py-7 text-[16px] text-red-500">
                                    Rp{" "}
                                    {item.expense.toLocaleString(
                                        "id-ID"
                                    )}
                                </td>

                                <td className="py-7 font-bold text-[16px] text-slate-900">
                                    Rp{" "}
                                    {Number(
                                        item.saldo
                                    ).toLocaleString(
                                        "id-ID"
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}