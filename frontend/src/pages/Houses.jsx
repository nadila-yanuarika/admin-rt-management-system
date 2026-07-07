import { useState, useEffect } from "react";
import axios from "axios";
import {
    House,
    User,
    Plus,
    Eye,
    Pencil,
    LayoutGrid,
    List,
} from "lucide-react";
import HouseModal from "../components/HouseModal";
import HouseDetailModal from "../components/HouseDetailModal";

export default function Houses() {
    const [houses, setHouses] =
        useState([]);

    useEffect(() => {
        getHouses();
    }, []);

    const getHouses = async () => {
        try {
            const res = await axios.get(
                "http://127.0.0.1:8000/api/rumahs"
            );

            setHouses(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const [openAdd, setOpenAdd] =
        useState(false);

    const [openEdit, setOpenEdit] =
        useState(false);

    const [openDetail, setOpenDetail] =
        useState(false);

    const [selectedHouse,
        setSelectedHouse] =
        useState(null);

    return (
        <div>
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h1 className="text-[35px] font-bold leading-none">
                        Rumah
                    </h1>

                    <p className="text-gray-500 text-[15px] mt-3">
                        20 rumah di perumahan dan status hunian saat ini.
                    </p>
                </div>

                <button
                    onClick={() => setOpenAdd(true)}
                    className="bg-blue-600 text-white px-5 py-3 rounded-2xl flex items-center gap-2 hover:bg-blue-700 transition"
                >
                    <Plus size={18} />
                    Tambah Rumah
                </button>
            </div>

            <div className="grid grid-cols-5 gap-6">
                {houses.map((house) => (
                    <div
                        key={house.nomor_rumah}
                        className="bg-white rounded-[28px] border border-slate-200 p-5 shadow-sm hover:shadow-md transition"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
                                <House
                                    size={22}
                                    className="text-blue-600"
                                />
                            </div>

                            <span
                                className={`px-3 py-1 rounded-full text-[13px] font-medium ${house.penghuni_aktif
                                    ? "bg-blue-50 text-blue-600"
                                    : "bg-orange-50 text-orange-600"
                                    }`}
                            >
                                {house.penghuni_aktif
                                    ? "Dihuni"
                                    : "Tidak Dihuni"}
                            </span>
                        </div>

                        <h2 className="text-[28px] font-bold text-slate-900">
                            {house.nomor_rumah}
                        </h2>

                        <div className="flex items-center gap-2 mt-4 text-slate-600">
                            <User size={15} />

                            <span className="text-[15px]">
                                {
                                    house.penghuni_aktif?.penghuni
                                        ?.nama_lengkap ||
                                    "Belum ada penghuni"
                                }
                            </span>
                        </div>

                        <p className="mt-4 text-[14px] text-slate-500">
                            {house.penghuni_aktif
                                ? `Sejak ${house.penghuni_aktif
                                    .tanggal_masuk
                                }`
                                : "Belum dihuni"}
                        </p>

                        <div className="grid grid-cols-2 gap-3 mt-5">
                            <button
                                onClick={() => {
                                    const freshHouse = houses.find(
                                        (h) => h.id === house.id
                                    );

                                    setSelectedHouse(freshHouse);
                                    setOpenDetail(true);
                                }}
                                className="h-10 rounded-2xl border border-slate-200 flex text-[14px] items-center justify-center gap-2 hover:bg-slate-100 transition"
                            >
                                <Eye size={15} />
                                Detail
                            </button>

                            <button
                                onClick={() => {
                                    const freshHouse = houses.find(
                                        (h) => h.id === house.id
                                    );

                                    setSelectedHouse(freshHouse);
                                    setOpenEdit(true);
                                }}
                                className="h-11 rounded-2xl bg-blue-600 text-white flex text-[14px] items-center justify-center gap-2 hover:bg-blue-700 transition"
                            >
                                <Pencil size={15} />
                                Edit
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <HouseModal
                open={openAdd}
                onClose={() => setOpenAdd(false)}
                title="Tambah Rumah"
                getHouses={getHouses}
            />

            <HouseModal
                open={openEdit}
                onClose={() => {
                    setOpenEdit(false);
                    setSelectedHouse(null);
                }}
                title="Edit Rumah"
                house={selectedHouse}
                getHouses={getHouses}
            />

            <HouseDetailModal
                open={openDetail}
                onClose={() => setOpenDetail(false)}
                house={selectedHouse}
            />
        </div>
    );
}