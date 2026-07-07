import axios from "axios";
import { useEffect, useState } from "react";
import {
    House,
    Users,
    Wallet,
    TrendingUp,
    Plus,
} from "lucide-react";

import StatCard from "../components/StatCard";
import PaymentChart from "../components/PaymentChart";
import PendingBills from "../components/PendingBills";
import RecentPaymentTable from "../components/RecentPaymentTable";
import DashboardStatusCard from "../components/DashboardStatusCard";

export default function Dashboard() {
    const [summary, setSummary] =
        useState(null);

    const [chartData, setChartData] =
        useState([]);

    const [pendingBills,
        setPendingBills] =
        useState([]);

    const [recentPayments,
        setRecentPayments] =
        useState([]);

    const fetchSummary = async () => {
        const res =
            await axios.get(
                "http://127.0.0.1:8000/api/dashboard/summary"
            );

        setSummary(res.data);
    };

    const fetchChart =
        async () => {
            const res =
                await axios.get(
                    `http://127.0.0.1:8000/api/laporan/chart?tahun=${new Date().getFullYear()}`
                );

            setChartData(res.data);
        };

    const fetchPendingBills =
        async () => {
            const res =
                await axios.get(
                    "http://127.0.0.1:8000/api/dashboard/pending-bills"
                );

            setPendingBills(
                res.data
            );
        };

    const fetchRecentPayments =
        async () => {
            const res =
                await axios.get(
                    "http://127.0.0.1:8000/api/dashboard/recent-payments"
                );

            setRecentPayments(
                res.data
            );
        };

    useEffect(() => {
        fetchSummary();
        fetchChart();
        fetchPendingBills();
        fetchRecentPayments();
    }, []);

    if (!summary) {
        return (
            <div className="h-125 flex items-center justify-center">
                Loading...
            </div>
        );
    }

    return (
        <>
            <div className="mb-10 flex justify-between">
                <div>
                    <h1 className="text-[35px] font-bold leading-none mt-2">
                        Dashboard
                    </h1>

                    <p className="text-gray-500 text-[15px] mt-5">
                        Ringkasan perumahan — rumah,
                        penghuni, dan keuangan.
                    </p>
                </div>

                <DashboardStatusCard />
            </div>

            <div className="grid grid-cols-4 gap-5">
                <StatCard
                    title="Total Rumah"
                    value={summary.total_rumah}
                    subtitle={`${summary.total_rumah} unit terdaftar`}
                    icon={<House className="text-blue-600" />}
                />

                <StatCard
                    title="Dihuni"
                    value={summary.dihuni}
                    subtitle={`${Math.round(
                        (summary.dihuni /
                            summary.total_rumah) *
                        100
                    )}% terisi`}
                    icon={<House className="text-green-600" />}
                />

                <StatCard
                    title="Rumah Kosong"
                    value={summary.kosong}
                    subtitle="Belum memiliki penghuni"
                    icon={<House className="text-gray-600" />}
                />

                <StatCard
                    title="Total Penghuni"
                    value={summary.total_penghuni}
                    subtitle="Tetap + Kontrak"
                    icon={<Users className="text-blue-600" />}
                />

                <StatCard
                    title="Pemasukan Bulan Ini"
                    value={`Rp ${Number(
                        summary.pemasukan
                    ).toLocaleString("id-ID")}`}
                    subtitle="Bulan berjalan"
                    icon={<TrendingUp className="text-green-600" />}
                />

                <StatCard
                    title="Pengeluaran Bulan Ini"
                    value={`Rp ${Number(
                        summary.pengeluaran
                    ).toLocaleString("id-ID")}`}
                    subtitle="Bulan berjalan"
                    icon={<TrendingUp className="text-orange-600" />}
                />

                <StatCard
                    title="Saldo Bulan Ini"
                    value={`Rp ${Number(
                        summary.saldo
                    ).toLocaleString("id-ID")}`}
                    subtitle="Pemasukan - Pengeluaran"
                    icon={<Wallet className="text-blue-600" />}
                />

                <StatCard
                    title="Tagihan Belum Lunas"
                    value={summary.belum_bayar}
                    subtitle="Perlu ditindaklanjuti"
                    icon={<Wallet className="text-orange-600" />}
                />
            </div>

            <div className="grid grid-cols-[2fr_1fr] gap-5 mt-5">
                <PaymentChart
                    data={chartData}
                />
                <PendingBills
                    bills={pendingBills}
                />
            </div>

            <RecentPaymentTable
                payments={
                    recentPayments
                }
            />
        </>
    );
}