export default function PrintableReport({
    summary,
    monthlyData,
    categoryData,
    year,
}) {
    return (
        <div id="print-report" className="hidden">
            <div className="min-h-screen bg-slate-50 text-slate-900">
                <div className="bg-linear-to-r from-blue-700 to-blue-500 text-white px-14 py-12">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-[42px] font-bold">
                                LAPORAN KEUANGAN KAS RT
                            </h1>

                            <p className="text-blue-100 text-lg mt-2">
                                RT 05 / RW 03
                                Periode Januari - Desember {year}
                            </p>
                        </div>

                        <div className="text-right">
                            <p className="text-blue-100 text-sm">
                                Dicetak pada
                            </p>

                            <p className="font-semibold text-lg">
                                {new Date().toLocaleDateString("id-ID")}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="px-14 py-10">
                    <div className="bg-white border border-slate-300 rounded-2xl overflow-hidden mb-10">
                        <div className="bg-slate-100 px-6 py-4 border-b">
                            <h2 className="font-bold text-lg">
                                Ringkasan Keuangan
                            </h2>
                        </div>

                        <table className="w-full">
                            <tbody>
                                <tr className="border-b">
                                    <td className="px-6 py-4 font-medium">
                                        Total Pemasukan
                                    </td>

                                    <td className="px-6 py-4 text-right font-bold text-emerald-600">
                                        Rp{" "}
                                        {Number(
                                            summary.pemasukan
                                        ).toLocaleString(
                                            "id-ID"
                                        )}
                                    </td>
                                </tr>

                                <tr className="border-b">
                                    <td className="px-6 py-4 font-medium">
                                        Total Pengeluaran
                                    </td>

                                    <td className="px-6 py-4 text-right font-bold text-red-600">
                                        Rp{" "}
                                        {Number(
                                            summary.pengeluaran
                                        ).toLocaleString(
                                            "id-ID"
                                        )}
                                    </td>
                                </tr>

                                <tr className="border-b">
                                    <td className="px-6 py-4 font-medium">
                                        Saldo Akhir
                                    </td>

                                    <td className="px-6 py-4 text-right font-bold text-blue-700">
                                        Rp{" "}
                                        {Number(
                                            summary.saldo
                                        ).toLocaleString(
                                            "id-ID"
                                        )}
                                    </td>
                                </tr>

                                <tr>
                                    <td className="px-6 py-4 font-medium">
                                        Rasio Tabungan
                                    </td>

                                    <td className="px-6 py-4 text-right font-bold">
                                        {summary.rasio}%
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="bg-white rounded-[30px] border border-slate-200 overflow-hidden mb-10">
                        <div className="px-8 py-6 border-b border-slate-200">
                            <h2 className="text-2xl font-bold">
                                Laporan Detail Bulanan
                            </h2>

                            <p className="text-slate-500 mt-1">
                                Pemasukan, pengeluaran, dan saldo setiap bulan
                            </p>
                        </div>

                        <table className="w-full">
                            <thead className="bg-slate-100">
                                <tr>
                                    <th className="text-left px-6 py-4">
                                        BULAN
                                    </th>

                                    <th className="text-left px-6 py-4">
                                        PEMASUKAN
                                    </th>

                                    <th className="text-left px-6 py-4">
                                        PENGELUARAN
                                    </th>

                                    <th className="text-left px-6 py-4">
                                        SALDO
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {monthlyData.map((item, index) => (
                                    <tr
                                        key={item.month}
                                        className={
                                            index % 2 === 0
                                                ? "bg-white"
                                                : "bg-slate-50"
                                        }
                                    >
                                        <td className="px-6 py-4 font-semibold">
                                            {item.month}
                                        </td>

                                        <td className="px-6 py-4 text-emerald-600 font-semibold">
                                            Rp{" "}
                                            {Number(
                                                item.income
                                            ).toLocaleString(
                                                "id-ID"
                                            )}
                                        </td>

                                        <td className="px-6 py-4 text-red-500 font-semibold">
                                            Rp{" "}
                                            {Number(
                                                item.expense
                                            ).toLocaleString(
                                                "id-ID"
                                            )}
                                        </td>

                                        <td className="px-6 py-4 text-blue-700 font-bold">
                                            Rp{" "}
                                            {Number(
                                                item.saldo
                                            ).toLocaleString(
                                                "id-ID"
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="bg-white rounded-[30px] border border-slate-200 overflow-hidden">
                        <div className="px-8 py-6 border-b border-slate-200">
                            <h2 className="text-2xl font-bold">
                                Pengeluaran Berdasarkan Kategori
                            </h2>

                            <p className="text-slate-500 mt-1">
                                Distribusi pengeluaran selama tahun {year}
                            </p>
                        </div>

                        <table className="w-full">
                            <thead className="bg-slate-100">
                                <tr>
                                    <th className="text-left px-6 py-4">
                                        KATEGORI
                                    </th>

                                    <th className="text-left px-6 py-4">
                                        TOTAL
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {categoryData.map((item, index) => (
                                    <tr
                                        key={item.name}
                                        className={
                                            index % 2 === 0
                                                ? "bg-white"
                                                : "bg-slate-50"
                                        }
                                    >
                                        <td className="px-6 py-4 font-medium">
                                            {item.name}
                                        </td>

                                        <td className="px-6 py-4 font-bold">
                                            Rp{" "}
                                            {Number(
                                                item.value
                                            ).toLocaleString(
                                                "id-ID"
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-end mt-24">
                        <div className="text-center">
                            <p className="text-slate-500">
                                Mengetahui,
                            </p>

                            <div className="h-20"></div>

                            <p className="font-bold text-lg">
                                Pak Rahmat
                            </p>

                            <p className="text-slate-500">
                                Ketua RT 05 / RW 03
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}