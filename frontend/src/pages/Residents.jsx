import { useState, useEffect } from "react";
import axios from "axios";
import ResidentModal from "../components/ResidentModal";
import ResidentDetailModal from "../components/ResidentDetailModal";
import DeleteResidentModal from "../components/DeleteResidentModal";
import {
    Search,
    Filter,
    Plus,
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

export default function Residents() {
    const [residents, setResidents] = useState([]);

    useEffect(() => {
        getResidents();
    }, []);

    const getResidents = async () => {
        try {
            const res = await axios.get(
                "http://127.0.0.1:8000/api/penghunis"
            );

            setResidents(res.data);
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

    const [selectedResident,
        setSelectedResident] =
        useState(null);

    const [showFilter, setShowFilter] =
        useState(false);

    const [statusFilter, setStatusFilter] =
        useState("Semua");

    const [marriedFilter, setMarriedFilter] =
        useState("Semua");

    const [search, setSearch] = useState("");

    const filteredResidents = residents.filter(
        (resident) => {
            const statusMatch =
                statusFilter === "Semua" ||
                resident.status_penghuni.toLowerCase() ===
                statusFilter.toLowerCase();

            const marriedText =
                resident.status_menikah
                    ? "Menikah"
                    : "Belum Menikah";

            const marriedMatch =
                marriedFilter === "Semua" ||
                marriedText === marriedFilter;

            const house =
                resident.rumah_aktif?.rumah?.nomor_rumah || "";

            const searchMatch =
                resident.nama_lengkap
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                house
                    .toLowerCase()
                    .includes(search.toLowerCase());

            return (
                statusMatch &&
                marriedMatch &&
                searchMatch
            );
        }
    );

    const formatResidentId = (id) => {
        return `R-${String(id).padStart(3, "0")}`;
    };

    return (
        <div>
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-[35px] font-bold leading-none">
                        Penghuni
                    </h1>

                    <p className="text-gray-500 text-[15px] mt-3">
                        Kelola seluruh data penghuni perumahan.
                    </p>
                </div>

                <button
                    onClick={() => setOpenAdd(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl flex items-center gap-3 shadow-sm"
                >
                    <Plus size={20} />
                    Tambah Penghuni
                </button>
            </div>

            <div className="bg-white rounded-[30px] border border-slate-200 mt-8 overflow-visible shadow-sm">
                <div className="p-5 border-b border-slate-200 flex justify-between items-center">
                    <div className="flex gap-4">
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
                                placeholder="Cari nama atau nomor rumah..."
                                className="w-105 h-12 pl-12 pr-4 rounded-2xl border border-slate-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                            />
                        </div>

                        <div className="relative">
                            <button
                                onClick={() =>
                                    setShowFilter(!showFilter)
                                }
                                className="h-12 px-6 border border-slate-200 rounded-2xl flex items-center gap-2 hover:bg-slate-50"
                            >
                                <Filter size={18} />
                                Filter
                            </button>


                            {showFilter && (
                                <div className="absolute top-16 left-0 bg-white w-75 rounded-3xl border border-slate-200 shadow-xl p-5 z-20">
                                    <h3 className="font-semibold mb-5">
                                        Filter Penghuni
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-sm text-slate-500">
                                                Status Penghuni
                                            </label>

                                            <select
                                                value={statusFilter}
                                                onChange={(e) =>
                                                    setStatusFilter(e.target.value)
                                                }
                                                className="w-full mt-2 h-11.5 border border-slate-200 rounded-2xl px-4"
                                            >
                                                <option>Semua</option>
                                                <option>Tetap</option>
                                                <option>Kontrak</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="text-sm text-slate-500">
                                                Status Pernikahan
                                            </label>

                                            <select
                                                value={marriedFilter}
                                                onChange={(e) =>
                                                    setMarriedFilter(e.target.value)
                                                }
                                                className="w-full mt-2 h-11.5 border border-slate-200 rounded-2xl px-4"
                                            >
                                                <option>Semua</option>
                                                <option>Menikah</option>
                                                <option>Belum Menikah</option>
                                            </select>
                                        </div>

                                        <button
                                            onClick={() => {
                                                setStatusFilter("Semua");
                                                setMarriedFilter("Semua");
                                            }}
                                            className="w-full h-11.5 rounded-2xl bg-slate-100 hover:bg-slate-200"
                                        >
                                            Reset Filter
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <p className="text-slate-500">
                        {filteredResidents.length} dari {residents.length}
                    </p>
                </div>

                <table className="w-full">
                    <thead className="border-b border-slate-200">
                        <tr>
                            <th className="text-left px-6 py-5 text-sm font-semibold text-slate-500 uppercase">
                                Nama Lengkap
                            </th>

                            <th className="text-left px-6 py-5 text-sm font-semibold text-slate-500 uppercase">
                                Foto KTP
                            </th>

                            <th className="text-left px-6 py-5 text-sm font-semibold text-slate-500 uppercase">
                                Status
                            </th>

                            <th className="text-left px-6 py-5 text-sm font-semibold text-slate-500 uppercase">
                                No. Telepon
                            </th>

                            <th className="text-left px-6 py-5 text-sm font-semibold text-slate-500 uppercase">
                                Pernikahan
                            </th>

                            <th className="text-left px-6 py-5 text-sm font-semibold text-slate-500 uppercase">
                                Rumah
                            </th>

                            <th className="text-center px-6 py-5 text-sm font-semibold text-slate-500 uppercase">
                                Aksi
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredResidents.map((resident) => (
                            <tr
                                key={resident.id}
                                className="border-b border-slate-100 hover:bg-slate-50 transition"
                            >
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-4">

                                        <div>
                                            <p className="font-semibold text-slate-900">
                                                {resident.nama_lengkap}
                                            </p>

                                            <p className="text-sm text-slate-500">
                                                {formatResidentId(resident.id)}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-6 py-5">
                                    <div className="w-20 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-3xl">
                                        {resident.foto_ktp ? (
                                            <img
                                                src={`http://127.0.0.1:8000/storage/${resident.foto_ktp}`}
                                                className="w-20 h-14 rounded-2xl object-cover"
                                            />
                                        ) : (
                                            <div className="w-20 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
                                                -
                                            </div>
                                        )}
                                    </div>
                                </td>

                                <td className="px-6 py-5">
                                    <span
                                        className={`px-4 py-1.5 rounded-full text-sm font-medium ${resident.status_penghuni === "tetap"
                                            ? "bg-blue-50 text-blue-600"
                                            : "bg-cyan-50 text-cyan-600"
                                            }`}
                                    >
                                        {resident.status_penghuni === "tetap"
                                            ? "Tetap"
                                            : "Kontrak"}
                                    </span>
                                </td>

                                <td className="px-6 py-5 text-slate-600">
                                    {resident.nomor_telepon}
                                </td>

                                <td className="px-6 py-5 text-slate-600">
                                    {resident.status_menikah ? "Menikah" : "Belum Menikah"}
                                </td>

                                <td className="px-6 py-5">
                                    <span className="font-semibold">
                                        {resident.rumah_aktif?.rumah?.nomor_rumah ??
                                            "-"}
                                    </span>
                                </td>

                                <td className="px-6 py-5">
                                    <div className="flex justify-center gap-4">
                                        <button
                                            onClick={() => {
                                                setSelectedResident(resident);
                                                setOpenDetail(true);
                                            }}
                                            className="text-slate-500 hover:text-blue-600"
                                        >
                                            <Eye size={18} />
                                        </button>

                                        <button
                                            onClick={() => {
                                                setSelectedResident(resident);
                                                setOpenEdit(true);
                                            }}
                                            className="text-slate-500 hover:text-amber-500"
                                        >
                                            <Pencil size={18} />
                                        </button>

                                        <button
                                            onClick={() => {
                                                setSelectedResident(resident);
                                                setOpenDelete(true);
                                            }}
                                            className="text-slate-500 hover:text-red-500"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <ResidentModal
                open={openAdd}
                onClose={() => setOpenAdd(false)}
                title="Tambah Penghuni"
                getResidents={getResidents}
            />

            <ResidentModal
                open={openEdit}
                onClose={() => setOpenEdit(false)}
                title="Edit Penghuni"
                resident={selectedResident}
                getResidents={getResidents}
            />

            <ResidentDetailModal
                open={openDetail}
                onClose={() => setOpenDetail(false)}
                resident={selectedResident}
            />

            <DeleteResidentModal
                open={openDelete}
                onClose={() => setOpenDelete(false)}
                resident={selectedResident}
                getResidents={getResidents}
            />

        </div>
    );
}