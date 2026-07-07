import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";
import PaymentDetailModal from "./PaymentDetailModal";

export default function RecentPaymentTable({
    payments,
}) {
    const navigate = useNavigate();

    const [openDetail, setOpenDetail] =
        useState(false);

    const [selectedPayment,
        setSelectedPayment] =
        useState(null);

    return (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 mt-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-lg font-semibold text-slate-800">
                        Aktivitas Pembayaran Terbaru
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        Riwayat transaksi pembayaran terakhir
                    </p>
                </div>

                <button
                    onClick={() =>
                        navigate("/payments")
                    }
                    className="text-sm text-blue-600 font-medium hover:text-blue-700"
                >
                    Lihat Semua
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                                No
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                                Penghuni
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                                Rumah
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                                Bulan
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                                Jumlah
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                                Status
                            </th>

                            <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase">
                                Aksi
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {payments.map((payment, index) => (
                            <tr
                                key={index}
                                className="border-b border-slate-100 hover:bg-slate-50 transition"
                            >
                                <td className="px-4 py-4 text-sm text-slate-500">
                                    {index + 1}
                                </td>

                                <td className="px-4 py-4">
                                    <p className="font-medium text-slate-800">
                                        {payment.penghuni?.nama_lengkap}
                                    </p>
                                </td>

                                <td className="px-4 py-4 text-slate-600">
                                    {payment.rumah?.nomor_rumah}
                                </td>

                                <td className="px-4 py-4 text-slate-600">
                                    {`${payment.bulan}/${payment.tahun}`}
                                </td>

                                <td className="px-4 py-4 font-semibold text-slate-800">
                                    {`Rp ${Number(
                                        payment.total
                                    ).toLocaleString(
                                        "id-ID"
                                    )}`}
                                </td>

                                <td className="px-4 py-4">
                                    <span
                                        className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${payment.status === "lunas"
                                            ? "bg-emerald-100 text-emerald-700"
                                            : "bg-orange-100 text-orange-700"
                                            }`}
                                    >
                                        {payment.status === "lunas"
                                            ? "Lunas"
                                            : "Belum Lunas"}
                                    </span>
                                </td>

                                <td className="px-4 py-4 text-center">
                                    <button
                                        onClick={() => {
                                            setSelectedPayment(payment);
                                            setOpenDetail(true);
                                        }}
                                        className="p-2 rounded-lg hover:bg-slate-100"
                                    >
                                        <Eye size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <PaymentDetailModal
                open={openDetail}
                onClose={() => setOpenDetail(false)}
                payment={selectedPayment}
            />
        </div>
    );
}