import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Modal from "./Modal";
import {
    User,
    Calendar,
    Clock,
    House,
} from "lucide-react";

export default function PaymentModal({
    open,
    onClose,
    title,
    getPayments,
}) {

    const [houses, setHouses] = useState([]);

    const [form, setForm] = useState({
        rumah_id: "",
        penghuni_id: "",
        bulan: new Date().toISOString().slice(0, 7),
        jumlah_bulan_kebersihan: 1,
        iuran_satpam: 100000,
        iuran_kebersihan: 15000,
        status: "",
        tanggal_bayar: new Date()
            .toISOString()
            .split("T")[0],
    });

    useEffect(() => {
        if (open) {
            getHouses();
        }
    }, [open]);

    const getHouses = async () => {
        const res = await axios.get(
            "http://127.0.0.1:8000/api/rumahs"
        );

        setHouses(
            res.data.filter(
                (r) => r.penghuni_aktif
            )
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const [tahun, bulan] =
                form.bulan.split("-");

            await axios.post(
                "http://127.0.0.1:8000/api/pembayarans",
                {
                    rumah_id:
                        form.rumah_id,
                    penghuni_id:
                        form.penghuni_id,
                    bulan,
                    tahun,
                    jumlah_bulan_kebersihan:
                        form.jumlah_bulan_kebersihan,
                    status:
                        form.status,
                    tanggal_bayar:
                        form.status === "belum_bayar"
                            ? null
                            : form.tanggal_bayar,
                }
            );

            toast.success(
                "Pembayaran berhasil ditambahkan 🎉"
            );

            getPayments();
            onClose();
        } catch (err) {
            console.log(err);

            toast.error(
                err.response?.data
                    ?.message ||
                "Terjadi kesalahan"
            );
        }
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            title={title}
        >
            <form
                onSubmit={handleSubmit}
                className="space-y-5 h-97.5 overflow-y-auto"
            >
                <div className="bg-blue-50 border border-blue-100 rounded-3xl p-5">
                    <h3 className="font-semibold text-slate-800">
                        Pembayaran
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                        Lengkapi data pembayaran yang akan ditambahkan.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-5">
                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Rumah
                        </label>

                        <div className="relative mt-2">
                            <House
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <select
                                value={form.rumah_id}
                                onChange={(e) => {
                                    const house =
                                        houses.find(
                                            (h) =>
                                                h.id ==
                                                e.target.value
                                        );

                                    setForm({
                                        ...form,
                                        rumah_id: e.target.value,
                                        penghuni_id:
                                            house?.penghuni_aktif
                                                ?.penghuni_id || "",
                                    });
                                }}
                                className="w-full h-13 pl-12 pr-4 border border-slate-200 rounded-2xl"
                            >
                                <option value="">
                                    Pilih Rumah
                                </option>

                                {houses.map((house) => (
                                    <option
                                        key={house.id}
                                        value={house.id}
                                    >
                                        {house.nomor_rumah}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Penghuni
                        </label>

                        <div className="relative mt-2">
                            <User
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                disabled
                                value={
                                    houses.find(
                                        (h) =>
                                            h.id == form.rumah_id
                                    )?.penghuni_aktif?.penghuni
                                        ?.nama_lengkap || ""
                                }
                                className="w-full h-13 pl-12 pr-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-600"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Bulan
                        </label>

                        <div className="relative mt-2">
                            <Calendar
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="month"
                                value={form.bulan}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        bulan: e.target.value,
                                    })
                                }
                                className="w-full h-13 pl-12 pr-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label>
                            Jumlah Bulan Kebersihan
                        </label>

                        <input
                            type="number"
                            min="1"
                            max="12"
                            value={form.jumlah_bulan_kebersihan}
                            onChange={(e) => {
                                const jumlah = Number(e.target.value);

                                setForm({
                                    ...form,
                                    jumlah_bulan_kebersihan: jumlah,
                                    iuran_kebersihan: 15000 * jumlah,
                                });
                            }}
                            className="w-full h-13 mt-2 px-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                        />
                        <p className="text-xs text-slate-500 mt-2">
                            Rp 15.000 × {form.jumlah_bulan_kebersihan} bulan
                        </p>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Iuran Satpam
                        </label>

                        <input
                            type="text"
                            disabled
                            value={`Rp ${Number(
                                form.iuran_satpam
                            ).toLocaleString("id-ID")}`}
                            className="w-full h-13 mt-2 px-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-600 cursor-not-allowed"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Iuran Kebersihan
                        </label>

                        <input
                            type="text"
                            disabled
                            value={`Rp ${Number(
                                form.iuran_kebersihan
                            ).toLocaleString("id-ID")}`}
                            className="w-full h-13 mt-2 px-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-600 cursor-not-allowed"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Status
                        </label>

                        <div className="relative mt-2">
                            <select
                                value={form.status}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        status: e.target.value,
                                    })
                                }
                                className="w-full h-13 px-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                            >
                                <option> Pilih Status </option>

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
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Tanggal Pembayaran
                        </label>

                        <input
                            type="date"
                            value={form.tanggal_bayar}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    tanggal_bayar: e.target.value,
                                })
                            }
                            disabled={form.status === "belum_bayar"}
                            className="w-full h-13 mt-2 px-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 disabled:bg-slate-50"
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