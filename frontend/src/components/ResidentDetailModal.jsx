import { useState } from "react";
import {
    User,
    Phone,
    House,
    Heart,
    IdCard,
} from "lucide-react";
import Modal from "./Modal";

export default function ResidentDetailModal({
    open,
    onClose,
    resident,
}) {
    if (!resident) return null;

    const [showKtp, setShowKtp] =
        useState(false);

    return (
        <>
            <Modal
                open={open}
                onClose={onClose}
                title="Detail Penghuni"
            >
                <div className="space-y-6 h-115 overflow-y-auto">
                    <div className="bg-linear-to-r from-blue-50 to-sky-50 rounded-3xl p-6 border border-blue-100">
                        <div className="flex items-center gap-5">
                            <div className="w-20 h-20 rounded-2xl bg-white shadow-sm overflow-hidden">
                                {resident.foto_ktp ? (
                                    <img
                                        src={`http://127.0.0.1:8000/storage/${resident.foto_ktp}`}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                                        Tidak ada foto
                                    </div>
                                )}
                            </div>

                            <div className="flex-1">
                                <h2 className="text-2xl font-bold text-slate-900">
                                    {resident.nama_lengkap}
                                </h2>

                                <p className="text-slate-500 mt-1">
                                    ID: {resident.id}
                                </p>

                                <span
                                    className={`inline-flex mt-4 px-4 py-1.5 rounded-full text-sm font-medium ${resident.status_penghuni === "tetap"
                                        ? "bg-blue-100 text-blue-700"
                                        : "bg-cyan-100 text-cyan-700"
                                        }`}
                                >
                                    {resident.status_penghuni === "tetap"
                                        ? "Tetap"
                                        : "Kontrak"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                        <div className="border border-slate-200 rounded-2xl p-5">
                            <div className="flex items-center gap-3 text-slate-500 mb-2">
                                <Phone size={18} />
                                <span className="text-sm">
                                    Nomor Telepon
                                </span>
                            </div>

                            <p className="font-semibold text-slate-800">
                                {resident.nomor_telepon}
                            </p>
                        </div>

                        <div className="border border-slate-200 rounded-2xl p-5">
                            <div className="flex items-center gap-3 text-slate-500 mb-2">
                                <House size={18} />
                                <span className="text-sm">
                                    Nomor Rumah
                                </span>
                            </div>

                            <p className="font-semibold text-slate-800">
                                {resident.rumah_aktif?.rumah?.nomor_rumah ?? "-"}
                            </p>
                        </div>

                        <div className="border border-slate-200 rounded-2xl p-5">
                            <div className="flex items-center gap-3 text-slate-500 mb-2">
                                <Heart size={18} />
                                <span className="text-sm">
                                    Status Pernikahan
                                </span>
                            </div>

                            <p className="font-semibold text-slate-800">
                                {resident.status_menikah
                                    ? "Menikah"
                                    : "Belum Menikah"}
                            </p>
                        </div>

                        <div className="border border-slate-200 rounded-2xl p-5">
                            <div className="flex items-center gap-3 text-slate-500 mb-2">
                                <IdCard size={18} />
                                <span className="text-sm">
                                    Status Penghuni
                                </span>
                            </div>

                            <p className="font-semibold text-slate-800">
                                {resident.status_penghuni === "tetap"
                                    ? "Tetap"
                                    : "Kontrak"}
                            </p>
                        </div>
                    </div>

                    <div className="border border-slate-200 rounded-2xl p-5">
                        <p className="text-sm text-slate-500 mb-4">
                            Foto KTP
                        </p>

                        {resident.foto_ktp ? (
                            <img
                                src={`http://127.0.0.1:8000/storage/${resident.foto_ktp}`}
                                onClick={() =>
                                    setShowKtp(true)
                                }
                                className="w-full h-55 object-contain rounded-xl border cursor-pointer hover:opacity-90"
                            />
                        ) : (
                            <p className="text-slate-400">
                                Tidak ada foto KTP
                            </p>
                        )}
                    </div>
                </div>
            </Modal>

            {
                showKtp && (
                    <div
                        onClick={() =>
                            setShowKtp(false)
                        }
                        className="fixed inset-0 bg-black/80 z-999 flex items-center justify-center p-10"
                    >
                        <img
                            src={`http://127.0.0.1:8000/storage/${resident.foto_ktp}`}
                            className="max-w-225 max-h-[90vh] rounded-2xl bg-white p-3"
                        />
                    </div>
                )
            }
        </>
    );
}