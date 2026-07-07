import Modal from "./Modal";
import {
    User,
    Home,
    Calendar,
    Wallet,
} from "lucide-react";

export default function PaymentDetailModal({
    open,
    onClose,
    payment,
}) {
    if (!payment) return null;

    const monthNames = [
        "Januari",
        "Februari",
        "Maret",
        "April",
        "Mei",
        "Juni",
        "Juli",
        "Agustus",
        "September",
        "Oktober",
        "November",
        "Desember",
    ];

    return (
        <Modal
            open={open}
            onClose={onClose}
            title="Detail Pembayaran"
        >
            <div className="space-y-5">
                <div className="bg-blue-50 border border-blue-100 rounded-3xl p-5">
                    <h3 className="font-semibold text-slate-800">
                        Informasi Pembayaran
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                        Detail transaksi pembayaran penghuni.
                    </p>
                </div>

                <div className="space-y-4 h-67.5 overflow-y-auto">
                    <div className="flex items-center gap-3">
                        <User
                            size={18}
                            className="text-slate-400"
                        />

                        <div>
                            <p className="text-sm text-slate-500">
                                Penghuni
                            </p>

                            <p className="font-semibold">
                                {payment.penghuni?.nama_lengkap}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Home
                            size={18}
                            className="text-slate-400"
                        />

                        <div>
                            <p className="text-sm text-slate-500">
                                Rumah
                            </p>

                            <p className="font-semibold">
                                {payment.rumah?.nomor_rumah}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Calendar
                            size={18}
                            className="text-slate-400"
                        />

                        <div>
                            <p className="text-sm text-slate-500">
                                Bulan Pembayaran
                            </p>
                            <p className="font-semibold">
                                {
                                    monthNames[
                                    Number(payment.bulan) - 1
                                    ]
                                }{" "}
                                {payment.tahun}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Wallet
                            size={18}
                            className="text-slate-400"
                        />

                        <div>
                            <p className="text-sm text-slate-500">
                                Total Pembayaran
                            </p>

                            <p className="font-semibold">
                                Rp{" "}
                                {Number(payment.total).toLocaleString(
                                    "id-ID"
                                )}
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500 mb-2">
                            Status
                        </p>

                        <span
                            className={`inline-flex px-4 py-2 rounded-full text-sm font-medium ${payment.status === "lunas"
                                ? "bg-emerald-100 text-emerald-700"
                                : payment.status === "sebagian"
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                        >
                            {
                                payment.status === "lunas"
                                    ? "Lunas"
                                    : payment.status === "sebagian"
                                        ? "Sebagian"
                                        : "Belum Bayar"
                            }
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <Calendar
                            size={18}
                            className="text-slate-400"
                        />

                        <div>
                            <p className="text-sm text-slate-500">
                                Tanggal Pembayaran
                            </p>

                            <p className="font-semibold">
                                {payment.tanggal_bayar
                                    ? new Date(
                                        payment.tanggal_bayar
                                    ).toLocaleDateString(
                                        "id-ID",
                                        {
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric",
                                        }
                                    )
                                    : "-"}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-2">
                    <button
                        onClick={onClose}
                        className="h-12 px-6 rounded-2xl bg-blue-600 text-white hover:bg-blue-700"
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </Modal>
    );
}