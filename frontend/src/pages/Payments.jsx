import { useMemo, useState, useEffect } from "react";
import axios from "axios";
import {
    Wallet,
    CircleCheck,
    Clock3,
    AlertCircle,
    Plus,
    Search,
} from "lucide-react";
import PaymentModal from "../components/PaymentModal";

export default function Payments() {
    useEffect(() => {
        getPayments();
    }, []);

    const getPayments = async () => {
        try {
            const res =
                await axios.get(
                    "http://127.0.0.1:8000/api/pembayarans"
                );

            setPayments(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const updateStatus = async (
        id,
        status
    ) => {
        try {
            await axios.put(
                `http://127.0.0.1:8000/api/pembayarans/${id}`,
                {
                    status,
                    tanggal_bayar:
                        status === "belum_bayar"
                            ? null
                            : new Date()
                                .toISOString()
                                .split("T")[0],
                }
            );

            getPayments();
        } catch (err) {
            console.log(err);
        }
    };

    const [openAdd, setOpenAdd] =
        useState(false);

    const [payments, setPayments] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [status, setStatus] =
        useState("Semua");

    const filteredPayments =
        payments.filter((payment) => {
            const searchMatch =
                payment.penghuni?.nama_lengkap
                    ?.toLowerCase()
                    .includes(search.toLowerCase()) ||
                payment.rumah?.nomor_rumah
                    ?.toLowerCase()
                    .includes(search.toLowerCase());

            const statusMatch =
                status === "Semua" ||
                payment.status === status;

            return (
                searchMatch &&
                statusMatch
            );
        });

    const totalIncome =
        payments
            .filter(
                (p) =>
                    p.status === "lunas"
            )
            .reduce(
                (a, b) =>
                    a + Number(b.total),
                0
            );

    const paidCount =
        payments.filter(
            (p) => p.status === "lunas"
        ).length;

    const partialCount =
        payments.filter(
            (p) =>
                p.status === "sebagian"
        ).length;

    const unpaidCount =
        payments.filter(
            (p) =>
                p.status ===
                "belum_bayar"
        ).length;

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

    const updateMonth = async (
        id,
        value
    ) => {
        const [tahun, bulan] =
            value.split("-");

        try {
            await axios.put(
                `http://127.0.0.1:8000/api/pembayarans/${id}`,
                {
                    bulan,
                    tahun,
                }
            );

            getPayments();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h1 className="text-[30px] font-bold leading-none">
                        Pembayaran
                    </h1>

                    <p className="text-slate-500 text-[14px] mt-2">
                        Catat dan pantau iuran bulanan satpam dan kebersihan.
                    </p>
                </div>

                <button
                    onClick={() => setOpenAdd(true)}
                    className="h-11.5 bg-blue-600 text-white px-5 rounded-2xl flex items-center gap-2 hover:bg-blue-700 transition"
                >
                    <Plus size={18} />
                    Catat Pembayaran
                </button>
            </div>

            <div className="grid grid-cols-4 gap-5">
                <div className="relative bg-white border border-slate-200 rounded-4xl px-7 py-7 shadow-sm h-37.5">
                    <div className="absolute top-7 right-7 w-14 h-14 rounded-[20px] bg-blue-50 flex items-center justify-center">
                        <Wallet
                            size={24}
                            className="text-blue-600"
                        />
                    </div>

                    <div className="flex flex-col justify-between h-full">
                        <p className="text-[13px] uppercase tracking-[1px] font-semibold text-slate-500 leading-7 pr-20">
                            Total Terkumpul
                        </p>

                        <h2 className="text-[22px] font-bold text-slate-900 leading-tight break-all">
                            Rp{" "}
                            {totalIncome.toLocaleString(
                                "id-ID"
                            )}
                        </h2>
                    </div>
                </div>

                <div className="relative bg-white border border-slate-200 rounded-4xl px-7 py-7 shadow-sm h-37.5">
                    <div className="absolute top-7 right-7 w-14 h-14 rounded-[20px] bg-emerald-50 flex items-center justify-center">
                        <CircleCheck
                            size={24}
                            className="text-emerald-600"
                        />
                    </div>

                    <div className="flex flex-col justify-between h-full">
                        <p className="text-[13px] uppercase tracking-[1px] font-semibold text-slate-500 leading-7 pr-20">
                            Lunas
                        </p>

                        <h2 className="text-[22px] font-bold text-slate-900">
                            {paidCount}
                        </h2>
                    </div>
                </div>

                <div className="relative bg-white border border-slate-200 rounded-4xl px-7 py-7 shadow-sm h-37.5">
                    <div className="absolute top-7 right-7 w-14 h-14 rounded-[20px] bg-orange-50 flex items-center justify-center">
                        <Clock3
                            size={24}
                            className="text-orange-600"
                        />
                    </div>

                    <div className="flex flex-col justify-between h-full">
                        <p className="text-[13px] uppercase tracking-[1px] font-semibold text-slate-500 leading-7 pr-20">
                            Sebagian
                        </p>

                        <h2 className="text-[22px] font-bold text-slate-900">
                            {partialCount}
                        </h2>
                    </div>
                </div>

                <div className="relative bg-white border border-slate-200 rounded-4xl px-7 py-7 shadow-sm h-37.5">
                    <div className="absolute top-7 right-7 w-14 h-14 rounded-[20px] bg-red-50 flex items-center justify-center">
                        <AlertCircle
                            size={24}
                            className="text-red-600"
                        />
                    </div>

                    <div className="flex flex-col justify-between h-full">
                        <div>
                            <p className="text-[13px] uppercase tracking-[1px] font-semibold text-slate-500 leading-7 pr-20">
                                Belum Bayar
                            </p>

                            <h2 className="text-[22px] font-bold text-slate-900 mt-4">
                                {unpaidCount}
                            </h2>
                        </div>

                        <p className="text-sm text-slate-500">
                            Perlu ditindaklanjuti
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-[28px] border border-slate-200 p-5 mt-5 grid grid-cols-3">
                <div>
                    <p className="text-sm text-slate-500">
                        Iuran Satpam
                    </p>

                    <h2 className="text-[20px] font-bold mt-2">
                        Rp 100.000
                        <span className="text-base font-normal text-slate-500">
                            {" "}
                            / bulan
                        </span>
                    </h2>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Iuran Kebersihan
                    </p>

                    <h2 className="text-[20px] font-bold mt-2">
                        Rp 15.000
                        <span className="text-base font-normal text-slate-500">
                            {" "}
                            / bulan
                        </span>
                    </h2>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Total per bulan
                    </p>

                    <h2 className="text-[20px] font-bold text-blue-600 mt-2">
                        Rp 115.000
                    </h2>
                </div>
            </div>

            <div className="bg-white rounded-[28px] border border-slate-200 mt-6 overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex justify-between items-center">
                    <div className="flex gap-3">
                        <div className="relative">
                            <Search
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                placeholder="Cari penghuni atau rumah..."
                                className="w-90 h-11.5 pl-12 pr-4 rounded-2xl border border-slate-200 text-sm"
                            />
                        </div>

                        <select
                            value={status}
                            onChange={(e) =>
                                setStatus(e.target.value)
                            }
                            className="w-45 h-11.5 border border-slate-200 rounded-2xl px-4 text-sm"
                        >
                            <option value="Semua">
                                Semua
                            </option>

                            <option value="lunas">
                                Lunas
                            </option>

                            <option value="sebagian">
                                Sebagian
                            </option>

                            <option value="belum_bayar">
                                Belum Bayar
                            </option>
                        </select>
                    </div>

                    <p className="text-sm text-slate-500">
                        {filteredPayments.length} data
                    </p>
                </div>

                <table className="w-full">
                    <thead className="border-b border-slate-200">
                        <tr className="text-sm text-slate-500">
                            <th className="text-left px-6 py-4">
                                Penghuni
                            </th>
                            <th className="text-left px-6 py-4">
                                Rumah
                            </th>
                            <th className="text-left px-6 py-4">
                                Bulan
                            </th>
                            <th className="text-left px-6 py-4">
                                Kebersihan
                            </th>
                            <th className="text-left px-6 py-4">
                                Total Iuran
                            </th>
                            <th className="text-left px-6 py-4">
                                Status
                            </th>
                            <th className="text-left px-6 py-4">
                                Tanggal
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredPayments.map(
                            (payment) => (
                                <tr
                                    key={payment.id}
                                    className="border-b border-slate-100 hover:bg-slate-50 transition h-19.5"
                                >
                                    <td className="px-6 py-4 font-semibold text-[15px] whitespace-nowrap">
                                        {payment.penghuni?.nama_lengkap}
                                    </td>

                                    <td className="px-6 py-4 text-[15px] text-slate-600">
                                        {payment.rumah?.nomor_rumah}
                                    </td>

                                    <td className="px-6 py-4 text-[15px] text-slate-600 whitespace-nowrap">
                                        {payment.status === "lunas" ? (
                                            <>
                                                {
                                                    monthNames[
                                                    Number(payment.bulan) - 1
                                                    ]
                                                }{" "}
                                                {payment.tahun}
                                            </>
                                        ) : (
                                            <select
                                                value={payment.bulan}
                                                onChange={(e) =>
                                                    updateMonth(
                                                        payment.id,
                                                        `${payment.tahun}-${e.target.value}`
                                                    )
                                                }
                                            >
                                                {monthNames.map((m, i) => (
                                                    <option
                                                        key={i}
                                                        value={i + 1}
                                                    >
                                                        {m}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {payment.jumlah_bulan_kebersihan} bulan
                                    </td>

                                    <td className="px-6 py-4 font-semibold whitespace-nowrap">
                                        Rp{" "}
                                        {Number(payment.total).toLocaleString(
                                            "id-ID"
                                        )}
                                    </td>

                                    <td className="px-6 py-4">
                                        {payment.status === "lunas" ? (
                                            <span className="inline-flex items-center justify-center min-w-22.5 h-8 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600">
                                                Lunas
                                            </span>
                                        ) : (
                                            <select
                                                value={payment.status}
                                                onChange={(e) =>
                                                    updateStatus(
                                                        payment.id,
                                                        e.target.value
                                                    )
                                                }
                                                className={`h-8 rounded-full px-3 text-xs font-medium border-0 outline-none cursor-pointer ${payment.status === "sebagian"
                                                    ? "bg-orange-50 text-orange-600"
                                                    : "bg-red-50 text-red-600"
                                                    }`}
                                            >
                                                {payment.status === "belum_bayar" && (
                                                    <>
                                                        <option value="belum_bayar">
                                                            Belum Bayar
                                                        </option>
                                                        <option value="sebagian">
                                                            Sebagian
                                                        </option>
                                                        <option value="lunas">
                                                            Lunas
                                                        </option>
                                                    </>
                                                )}

                                                {payment.status === "sebagian" && (
                                                    <>
                                                        <option value="sebagian">
                                                            Sebagian
                                                        </option>
                                                        <option value="lunas">
                                                            Lunas
                                                        </option>
                                                    </>
                                                )}
                                            </select>
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-[13px] text-slate-600 whitespace-nowrap">
                                        {
                                            payment.tanggal_bayar
                                                ? new Date(
                                                    payment.tanggal_bayar
                                                ).toLocaleDateString(
                                                    "id-ID",
                                                    {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric",
                                                    }
                                                )
                                                : "-"
                                        }
                                    </td>
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            </div>

            <PaymentModal
                open={openAdd}
                onClose={() =>
                    setOpenAdd(false)
                }
                title="Tambah Pembayaran"
                getPayments={getPayments}
            />
        </div>
    );
}