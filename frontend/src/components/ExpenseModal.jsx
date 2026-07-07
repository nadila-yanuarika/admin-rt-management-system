import { useState, useEffect } from "react";
import Modal from "./Modal";
import {
    Calendar,
} from "lucide-react";
import axios from "axios";

export default function ExpenseModal({
    open,
    onClose,
    title,
    expense,
    categories,
    fetchExpenses,
}) {
    const [form, setForm] = useState({
        tanggal: "",
        kategori_pengeluaran_id: "",
        keterangan: "",
        nominal: "",
    });

    useEffect(() => {
        if (expense) {
            setForm({
                tanggal:
                    expense.tanggal,
                kategori_pengeluaran_id:
                    expense.kategori_pengeluaran_id,
                keterangan:
                    expense.keterangan,
                nominal:
                    expense.nominal,
            });
        } else {
            setForm({
                tanggal: "",
                kategori_pengeluaran_id:
                    "",
                keterangan: "",
                nominal: "",
            });
        }
    }, [expense]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (expense) {
                await axios.put(
                    `http://127.0.0.1:8000/api/pengeluarans/${expense.id}`,
                    form
                );
            } else {
                await axios.post(
                    "http://127.0.0.1:8000/api/pengeluarans",
                    form
                );
            }

            fetchExpenses();
            onClose();
        } catch (err) {
            console.log(err);
        }
    };

    const formatRupiah = (value) => {
        const numberString =
            value.replace(/\D/g, "");

        return new Intl.NumberFormat(
            "id-ID"
        ).format(numberString);
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            title={title}
        >
            <form
                onSubmit={handleSubmit}
                className="space-y-7 h-97.5 overflow-y-auto"
            >
                <div className="bg-blue-50 border border-blue-100 rounded-3xl p-5">
                    <h3 className="font-semibold text-slate-800">
                        Informasi Pengeluaran
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                        Lengkapi data pengeluaran yang akan ditambahkan.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-5">
                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Tanggal
                        </label>

                        <div className="relative mt-2">
                            <Calendar
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="date"
                                value={form.tanggal}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        tanggal:
                                            e.target.value,
                                    })
                                }
                                className="w-full h-13 pl-12 pr-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Kategori
                        </label>

                        <select
                            className="w-full h-13 mt-2 px-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                            value={
                                form.kategori_pengeluaran_id
                            }
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    kategori_pengeluaran_id:
                                        e.target.value,
                                })
                            }
                        >
                            <option value="">
                                Pilih kategori
                            </option>

                            {categories.map((item) => (
                                <option
                                    key={item.id}
                                    value={item.id}
                                >
                                    {item.nama_kategori}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Keterangan
                        </label>

                        <textarea
                            value={form.keterangan}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    keterangan:
                                        e.target.value,
                                })
                            }
                            className="w-full mt-2 border border-slate-200 rounded-2xl px-4 py-3"
                            rows={4}
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Jumlah
                        </label>

                        <input
                            type="text"
                            value={
                                form.nominal
                                    ? `Rp ${formatRupiah(
                                        form.nominal
                                    )}`
                                    : ""
                            }
                            onChange={(e) => {
                                const value =
                                    e.target.value.replace(
                                        /\D/g,
                                        ""
                                    );

                                setForm({
                                    ...form,
                                    nominal: value,
                                });
                            }}
                            className="w-full h-13 mt-2 px-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                            placeholder="Rp 0"
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="h-12 px-6 rounded-2xl border border-slate-200 font-medium hover:bg-slate-50"
                    >
                        Batal
                    </button>

                    <button
                        type="submit"
                        className="h-12 px-6 rounded-2xl bg-blue-600 text-white font-medium hover:bg-blue-700"
                    >
                        Simpan
                    </button>
                </div>
            </form>
        </Modal>
    );
}