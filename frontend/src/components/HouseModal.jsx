import Modal from "./Modal";
import { useEffect, useState } from "react";
import axios from "axios";
import {
    User,
    House,
    Calendar,
} from "lucide-react";
import { toast } from "react-toastify";

export default function HouseModal({
    open,
    onClose,
    title,
    house = null,
    getHouses,
}) {
    const [form, setForm] = useState({
        nomor_rumah: "",
        status_rumah: "tidak_dihuni",
        penghuni_id: "",
        tanggal_masuk:
            new Date().toISOString().split("T")[0],
    });

    useEffect(() => {
        if (open && house) {
            setForm({
                nomor_rumah: house.nomor_rumah,
                status_rumah: house.status_rumah,
                penghuni_id:
                    house.penghuni_aktif?.penghuni_id || "",
                tanggal_masuk:
                    house.penghuni_aktif?.tanggal_masuk ||
                    new Date()
                        .toISOString()
                        .split("T")[0],
            });
        }
    }, [house, open]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const [residents, setResidents] = useState([]);

    useEffect(() => {
        if (open) {
            getResidents();
        }
    }, [open]);

    const getResidents = async () => {
        const res = await axios.get(
            "http://127.0.0.1:8000/api/penghunis"
        );

        const availableResidents = res.data.filter(
            (r) =>
                !r.rumah_aktif ||
                r.rumah_aktif?.rumah?.id === house?.id
        );

        setResidents(availableResidents);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let rumah;

            if (house) {
                const res = await axios.put(
                    `http://127.0.0.1:8000/api/rumahs/${house.id}`,
                    {
                        nomor_rumah: form.nomor_rumah,
                        status_rumah: form.penghuni_id
                            ? "dihuni"
                            : "tidak_dihuni",
                    }
                );

                rumah = res.data;
            } else {
                const res = await axios.post(
                    "http://127.0.0.1:8000/api/rumahs",
                    {
                        nomor_rumah: form.nomor_rumah,
                        status_rumah: form.penghuni_id
                            ? "dihuni"
                            : "tidak_dihuni",
                    }
                );

                rumah = res.data;
            }

            const currentPenghuniId =
                house?.penghuni_aktif?.penghuni_id;

            if (
                house?.penghuni_aktif &&
                Number(currentPenghuniId) !==
                Number(form.penghuni_id)
            ) {
                await axios.put(
                    `http://127.0.0.1:8000/api/rumah-penghunis/${house.penghuni_aktif.id}`,
                    {
                        tanggal_keluar:
                            new Date()
                                .toISOString()
                                .split("T")[0],
                        is_active: false,
                    }
                );
            }

            if (
                form.penghuni_id &&
                Number(currentPenghuniId) !==
                Number(form.penghuni_id)
            ) {
                await axios.post(
                    "http://127.0.0.1:8000/api/rumah-penghunis",
                    {
                        rumah_id: rumah.id,
                        penghuni_id: form.penghuni_id,
                        tanggal_masuk:
                            form.tanggal_masuk,
                        is_active: true,
                    }
                );
            }

            if (
                house?.penghuni_aktif &&
                Number(currentPenghuniId) ===
                Number(form.penghuni_id)
            ) {
                await axios.put(
                    `http://127.0.0.1:8000/api/rumah-penghunis/${house.penghuni_aktif.id}`,
                    {
                        tanggal_masuk:
                            form.tanggal_masuk,
                    }
                );
            }

            toast.success(
                house
                    ? "Data rumah berhasil diperbarui ✨"
                    : "Rumah berhasil ditambahkan 🎉"
            );

            getHouses();
            onClose();
        } catch (err) {
            console.log(err);

            toast.error(
                err.response?.data?.message ||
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
                className="space-y-7 h-97.5 overflow-y-auto"
            >
                <div className="bg-blue-50 border border-blue-100 rounded-3xl p-5">
                    <h3 className="font-semibold text-slate-800">
                        Informasi Rumah
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                        Lengkapi data rumah yang akan ditambahkan.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-5">
                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Nomor Rumah
                        </label>

                        <div className="relative mt-2">
                            <House
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                name="nomor_rumah"
                                value={form.nomor_rumah}
                                onChange={handleChange}
                                placeholder="Masukkan nomor rumah"
                                className="w-full h-13 pl-12 pr-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Nama Penghuni
                        </label>

                        <div className="relative mt-2">
                            <User
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <select
                                name="penghuni_id"
                                value={form.penghuni_id}
                                onChange={handleChange}
                                className="w-full h-13 pl-12 pr-4 border border-slate-200 rounded-2xl"
                            >
                                <option value="">
                                    Pilih Penghuni
                                </option>

                                {residents.map((resident) => (
                                    <option
                                        key={resident.id}
                                        value={resident.id}
                                    >
                                        {resident.nama_lengkap}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Tanggal Dihuni
                        </label>

                        <div className="relative mt-2">
                            <Calendar
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="date"
                                name="tanggal_masuk"
                                value={form.tanggal_masuk}
                                disabled={!form.penghuni_id}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        tanggal_masuk:
                                            e.target.value,
                                    })
                                }
                                className="w-full h-13 pl-12 pr-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed"
                            />
                        </div>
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
                        {house
                            ? "Update Rumah"
                            : "Simpan Rumah"}
                    </button>
                </div>
            </form>
        </Modal>
    );
}