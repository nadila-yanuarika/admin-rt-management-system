import Modal from "./Modal";
import { useEffect, useState } from "react";
import axios from "axios";
import {
    User,
    Phone,
    House,
    Heart,
    Upload,
    IdCard,
} from "lucide-react";
import { toast } from "react-toastify";

export default function ResidentModal({
    open,
    onClose,
    title,
    resident = null,
    getResidents,
}) {

    const [form, setForm] = useState({
        nama_lengkap: "",
        nomor_telepon: "",
        status_penghuni: "tetap",
        status_menikah: false,
        foto_ktp: null,
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData =
                new FormData();

            formData.append(
                "nama_lengkap",
                form.nama_lengkap
            );

            formData.append(
                "nomor_telepon",
                form.nomor_telepon
            );

            formData.append(
                "status_penghuni",
                form.status_penghuni
            );

            formData.append(
                "status_menikah",
                form.status_menikah ? 1 : 0
            );

            if (form.foto_ktp) {
                formData.append(
                    "foto_ktp",
                    form.foto_ktp
                );
            }

            let penghuni;

            if (resident) {
                formData.append(
                    "_method",
                    "PUT"
                );

                const res =
                    await axios.post(
                        `http://127.0.0.1:8000/api/penghunis/${resident.id}`,
                        formData
                    );

                penghuni = res.data;
            } else {
                const res =
                    await axios.post(
                        "http://127.0.0.1:8000/api/penghunis",
                        formData
                    );

                penghuni = res.data;
            }

            getResidents();
            onClose();

            toast.success(
                resident
                    ? "Data penghuni berhasil diperbarui ✨"
                    : "Penghuni berhasil ditambahkan 🎉"
            );
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Terjadi kesalahan"
            );
        }
    };

    const [preview, setPreview] =
        useState(null);

    useEffect(() => {
        if (open && resident) {
            setForm({
                nama_lengkap: resident.nama_lengkap,
                nomor_telepon: resident.nomor_telepon,
                status_penghuni: resident.status_penghuni,
                status_menikah: resident.status_menikah,
                foto_ktp: null,
            });

            if (resident.foto_ktp) {
                setPreview(
                    `http://127.0.0.1:8000/storage/${resident.foto_ktp}`
                );
            } else {
                setPreview(null);
            }
        }

        if (open && !resident) {
            setForm({
                nama_lengkap: "",
                nomor_telepon: "",
                status_penghuni: "tetap",
                status_menikah: false,
                foto_ktp: null,
            });

            setPreview(null);
        }
    }, [resident, open]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const [houses, setHouses] =
        useState([]);

    useEffect(() => {
        if (open) {
            getHouses();
        }
    }, [open, resident]);

    const getHouses = async () => {
        const [houseRes, residentRes] =
            await Promise.all([
                axios.get(
                    "http://127.0.0.1:8000/api/rumahs"
                ),
                axios.get(
                    "http://127.0.0.1:8000/api/penghunis"
                ),
            ]);

        const houses = houseRes.data;
        const residents = residentRes.data;

        const occupiedHouseIds = residents
            .filter(
                (resident) => resident.rumah_aktif
            )
            .map(
                (resident) =>
                    resident.rumah_aktif.rumah.id
            );

        const availableHouses = houses.filter(
            (house) =>
                !occupiedHouseIds.includes(house.id)
        );

        if (
            resident?.rumah_aktif?.rumah?.id
        ) {
            const currentHouse =
                houses.find(
                    (house) =>
                        house.id ===
                        resident.rumah_aktif.rumah.id
                );

            if (
                currentHouse &&
                !availableHouses.some(
                    (house) =>
                        house.id === currentHouse.id
                )
            ) {
                availableHouses.push(
                    currentHouse
                );
            }
        }

        setHouses(availableHouses);
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            title={title}
        >
            <form
                onSubmit={handleSubmit}
                className="space-y-7 h-112.5 overflow-y-auto"
            >
                <div className="bg-blue-50 border border-blue-100 rounded-3xl p-5">
                    <h3 className="font-semibold text-slate-800">
                        Informasi Penghuni
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                        Lengkapi data penghuni yang akan ditambahkan.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-5">
                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Nama Lengkap
                        </label>

                        <div className="relative mt-2">
                            <User
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                name="nama_lengkap"
                                value={form.nama_lengkap}
                                onChange={handleChange}
                                placeholder="Masukkan nama lengkap"
                                className="w-full h-13 pl-12 pr-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            No. Telepon
                        </label>

                        <div className="relative mt-2">
                            <Phone
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                name="nomor_telepon"
                                value={form.nomor_telepon}
                                onChange={handleChange}
                                placeholder="+62..."
                                className="w-full h-13 pl-12 pr-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Status Penghuni
                        </label>

                        <select
                            name="status_penghuni"
                            value={form.status_penghuni}
                            onChange={handleChange}
                            className="w-full h-13 mt-2 px-4 border border-slate-200 rounded-2xl"
                        >
                            <option value="tetap">
                                Tetap
                            </option>

                            <option value="kontrak">
                                Kontrak
                            </option>
                        </select>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">
                            Status Pernikahan
                        </label>

                        <div className="relative mt-2">
                            <Heart
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <select
                                value={
                                    form.status_menikah
                                        ? "true"
                                        : "false"
                                }
                                onChange={(e) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        status_menikah:
                                            e.target.value === "true",
                                    }))
                                }
                                className="w-full h-13 pl-12 pr-4 border border-slate-200 rounded-2xl"
                            >
                                <option value="false">
                                    Belum Menikah
                                </option>

                                <option value="true">
                                    Menikah
                                </option>
                            </select>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="text-sm font-medium text-slate-700">
                        Upload Foto KTP
                    </label>

                    <label className="mt-3 border-2 border-dashed border-slate-300 rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition">

                        {preview && (
                            <>
                                <img
                                    src={preview}
                                    alt="Preview KTP"
                                    className="w-52 h-32 object-cover rounded-2xl mb-5 border border-slate-200"
                                />

                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.preventDefault();

                                        setPreview(null);

                                        setForm((prev) => ({
                                            ...prev,
                                            foto_ktp: null,
                                        }));
                                    }}
                                    className="mb-5 px-4 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-sm"
                                >
                                    Hapus Foto
                                </button>
                            </>
                        )}

                        <Upload
                            size={32}
                            className="text-slate-400"
                        />

                        <p className="mt-4 font-medium text-slate-700">
                            {preview
                                ? "Klik untuk mengganti foto KTP"
                                : "Klik untuk upload foto KTP"}
                        </p>

                        <p className="text-sm text-slate-500 mt-1">
                            PNG, JPG maksimal 2 MB
                        </p>

                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                                const file = e.target.files[0];

                                setForm((prev) => ({
                                    ...prev,
                                    foto_ktp: file,
                                }));

                                if (file) {
                                    setPreview(
                                        URL.createObjectURL(file)
                                    );
                                }
                            }}
                        />
                    </label>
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
                        Simpan Penghuni
                    </button>
                </div>
            </form>
        </Modal>
    );
}