import { useMemo, useState, useEffect } from "react";
import {
    Plus,
    Filter,
    Pencil,
    Trash2,
} from "lucide-react";
import ExpenseModal from "../components/ExpenseModal";
import DeleteExpenseModal from "../components/DeleteExpenseModal";
import axios from "axios";

export default function Expenses() {
    const [expenses, setExpenses] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchExpenses();
        fetchCategories();
    }, []);

    const fetchExpenses = async () => {
        try {
            const res = await axios.get(
                "http://127.0.0.1:8000/api/pengeluarans"
            );

            setExpenses(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await axios.get(
                "http://127.0.0.1:8000/api/kategori-pengeluarans"
            );

            setCategories(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const [openAdd, setOpenAdd] =
        useState(false);

    const [openEdit, setOpenEdit] =
        useState(false);

    const [openDelete, setOpenDelete] =
        useState(false);

    const [openDetail, setOpenDetail] =
        useState(false);

    const [selectedExpense,
        setSelectedExpense] =
        useState(null);

    const [month, setMonth] =
        useState("Semua bulan");

    const [category, setCategory] =
        useState("Semua kategori");

    const [year, setYear] =
        useState(
            new Date()
                .getFullYear()
                .toString()
        );

    const filteredData = expenses.filter((item) => {
        const monthMatch =
            month === "Semua bulan" ||
            new Date(item.tanggal)
                .toLocaleDateString("id-ID", {
                    month: "long",
                })
                .toLowerCase() ===
            month.toLowerCase();

        const categoryMatch =
            category === "Semua kategori" ||
            item.kategori?.nama_kategori ===
            category;

        const yearMatch =
            item.tanggal.startsWith(year);

        return (
            monthMatch &&
            categoryMatch &&
            yearMatch
        );
    });

    const totalExpense = useMemo(
        () =>
            filteredData.reduce(
                (a, b) =>
                    a + Number(b.nominal),
                0
            ),
        [filteredData]
    );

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

    const years = [...new Set(
        expenses.map((item) =>
            new Date(item.tanggal)
                .getFullYear()
                .toString()
        )
    )];

    return (
        <div>
            <div className="flex justify-between items-start mb-7">
                <div>
                    <h1 className="text-[35px] font-bold leading-none">
                        Pengeluaran
                    </h1>

                    <p className="text-gray-500 text-[15px] mt-3">
                        Pantau semua pengeluaran
                        perumahan berdasarkan
                        kategori.
                    </p>
                </div>

                <button
                    onClick={() =>
                        setOpenAdd(true)
                    }
                    className="h-11.5 px-5 rounded-2xl bg-blue-600 text-white flex items-center gap-2 hover:bg-blue-700 transition"
                >
                    <Plus size={18} />
                    Tambah Pengeluaran
                </button>
            </div>

            <div className="bg-white rounded-[28px] border border-slate-200 overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex justify-between items-center">
                    <div className="flex gap-4 items-center">
                        <div className="flex items-center gap-2 text-slate-500">
                            <Filter size={18} />
                            Filters
                        </div>

                        <select
                            value={month}
                            onChange={(e) =>
                                setMonth(e.target.value)
                            }
                            className="h-11.5 px-2 rounded-2xl border border-slate-200"
                        >
                            <option value="Semua bulan">
                                Semua bulan
                            </option>

                            {monthNames.map((item) => (
                                <option
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </option>
                            ))}
                        </select>

                        <select
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value)
                            }
                            className="h-11.5 px-2 rounded-2xl border border-slate-200"
                        >
                            <option>
                                Semua kategori
                            </option>

                            {categories.map((item) => (
                                <option
                                    key={item.id}
                                    value={item.nama_kategori}
                                >
                                    {item.nama_kategori}
                                </option>
                            ))}
                        </select>

                        <select
                            value={year}
                            onChange={(e) =>
                                setYear(e.target.value)
                            }
                            className="h-11.5 px-4 rounded-2xl border border-slate-200"
                        >
                            {years.map((item) => (
                                <option
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="text-right">
                        <p className="text-slate-500">
                            Total:
                            <span className="font-bold text-slate-900 ml-2">
                                Rp{" "}
                                {totalExpense.toLocaleString(
                                    "id-ID"
                                )}
                            </span>
                        </p>
                    </div>
                </div>

                <table className="w-full">
                    <thead className="border-b border-slate-200">
                        <tr className="text-slate-500 text-sm">
                            <th className="text-left px-6 py-5">
                                TANGGAL
                            </th>

                            <th className="text-left px-6 py-5">
                                KATEGORI
                            </th>

                            <th className="text-left px-6 py-5">
                                KETERANGAN
                            </th>

                            <th className="text-left px-6 py-5">
                                JUMLAH
                            </th>

                            <th className="text-center px-6 py-5">
                                AKSI
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredData.map(
                            (item) => (
                                <tr
                                    key={item.id}
                                    className="border-b border-slate-100 hover:bg-slate-50 transition"
                                >
                                    <td className="px-6 py-5 text-slate-600">
                                        {item.tanggal}
                                    </td>

                                    <td className="px-6 py-5">
                                        <span className="px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium">
                                            {item.kategori?.nama_kategori}
                                        </span>
                                    </td>

                                    <td className="px-6 py-5">
                                        {item.keterangan}
                                    </td>

                                    <td className="px-6 py-5 font-semibold">
                                        Rp{" "}
                                        {Number(
                                            item.nominal
                                        ).toLocaleString("id-ID")}
                                    </td>

                                    <td className="px-6 py-5">
                                        <div className="flex justify-center gap-5">
                                            <button
                                                onClick={() => {
                                                    setSelectedExpense(item);
                                                    setOpenEdit(true);
                                                }}
                                                className="text-slate-500 hover:text-amber-500"
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                onClick={() => {
                                                    setSelectedExpense(item);
                                                    setOpenDelete(true);
                                                }}
                                                className="text-slate-500 hover:text-red-500"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            </div>

            <ExpenseModal
                open={openAdd}
                onClose={() =>
                    setOpenAdd(false)
                }
                title="Tambah Pengeluaran"
                expense={null}
                categories={categories}
                fetchExpenses={
                    fetchExpenses
                }
            />

            <ExpenseModal
                open={openEdit}
                onClose={() =>
                    setOpenEdit(false)
                }
                title="Edit Pengeluaran"
                expense={selectedExpense}
                categories={categories}
                fetchExpenses={
                    fetchExpenses
                }
            />

            <DeleteExpenseModal
                open={openDelete}
                onClose={() => setOpenDelete(false)}
                expense={selectedExpense}
                fetchExpenses={fetchExpenses}
            />
        </div>
    );
}