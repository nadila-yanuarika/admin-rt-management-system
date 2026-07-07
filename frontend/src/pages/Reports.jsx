import { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
    TrendingUp,
    TrendingDown,
    Wallet,
    PiggyBank,
    Download,
    FileSpreadsheet,
} from "lucide-react";
import ReportStatCard from "../components/ReportStatCard";
import ReportCharts from "../components/ReportCharts";
import MonthlyReportTable from "../components/MonthlyReportTable";
import PrintableReport from "../components/PrintableReport";

export default function Reports() {
    const [summary, setSummary] = useState({
        pemasukan: 0,
        pengeluaran: 0,
        saldo: 0,
        rasio: 0,
    });

    const [chartData, setChartData] =
        useState([]);

    const [categoryData, setCategoryData] =
        useState([]);

    const [monthlyData, setMonthlyData] =
        useState([]);

    const [year, setYear] =
        useState(
            new Date()
                .getFullYear()
                .toString()
        );

    useEffect(() => {
        fetchSummary();
        fetchChart();
        fetchCategories();
        fetchMonthly();
    }, [year]);

    const fetchSummary = async () => {
        const res = await axios.get(
            `http://127.0.0.1:8000/api/laporan/summary?tahun=${year}`
        );

        setSummary(res.data);
    };

    const fetchChart = async () => {
        const res =
            await axios.get(
                `http://127.0.0.1:8000/api/laporan/chart?tahun=${year}`
            );

        setChartData(res.data);
    };

    const fetchCategories =
        async () => {
            const res =
                await axios.get(
                    `http://127.0.0.1:8000/api/laporan/categories?tahun=${year}`
                );

            setCategoryData(
                res.data
            );
        };

    const fetchMonthly = async () => {
        const res =
            await axios.get(
                `http://127.0.0.1:8000/api/laporan/monthly?tahun=${year}`
            );

        setMonthlyData(
            res.data
        );
    };

    const reportRef = useRef(null);
    const handlePrint = () => {
        window.print();
    };

    return (
        <div ref={reportRef}>
            <div className="flex justify-between items-start mb-10">
                <div>
                    <h1 className="text-[30px] font-bold leading-none">
                        Laporan Keuangan
                    </h1>

                    <p className="text-slate-500 text-[14px] mt-2">
                        Ringkasan tahunan pemasukan, pengeluaran,
                        dan rincian per kategori.
                    </p>
                </div>

                <div className="flex gap-4 items-center">
                    <select
                        value={year}
                        onChange={(e) =>
                            setYear(e.target.value)
                        }
                        className="h-12 px-5 rounded-2xl border border-slate-200 bg-white"
                    >
                        <option>2026</option>
                        <option>2025</option>
                        <option>2024</option>
                    </select>

                    <button
                        onClick={handlePrint}
                        className="h-12 px-6 rounded-2xl bg-blue-600 text-white flex items-center gap-3 shadow-sm hover:bg-blue-700"
                    >
                        <Download size={20} />
                        PDF
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-5">
                <ReportStatCard
                    title="Pemasukan Tahunan"
                    value={`Rp ${Number(
                        summary.pemasukan
                    ).toLocaleString("id-ID")}`}
                    icon={<TrendingUp size={24} className="text-emerald-600" />}
                    iconBg="bg-emerald-50"
                />

                <ReportStatCard
                    title="Pengeluaran Tahunan"
                    value={`Rp ${Number(
                        summary.pengeluaran
                    ).toLocaleString("id-ID")}`}
                    icon={<TrendingDown size={24} className="text-orange-600" />}
                    iconBg="bg-orange-50"
                />

                <ReportStatCard
                    title="Saldo Bersih"
                    value={`Rp ${Number(
                        summary.saldo
                    ).toLocaleString("id-ID")}`}
                    icon={<Wallet size={24} className="text-blue-600" />}
                    iconBg="bg-blue-50"
                />

                <ReportStatCard
                    title="Rasio Tabungan"
                    value={`${summary.rasio}%`}
                    icon={<PiggyBank size={24} className="text-sky-600" />}
                    iconBg="bg-sky-50"
                />
            </div>

            <ReportCharts
                incomeExpense={
                    chartData
                }
                categoryData={
                    categoryData
                }
            />

            <MonthlyReportTable
                monthlyData={monthlyData}
            />

            <PrintableReport
                summary={summary}
                monthlyData={monthlyData}
                categoryData={categoryData}
                year={year}
            />
        </div>
    );
}