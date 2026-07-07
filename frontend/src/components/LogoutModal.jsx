import {
    LogOut,
    X,
} from "lucide-react";

export default function LogoutModal({
    open,
    onClose,
    onConfirm,
}) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-9999">
            <div className="w-105 bg-white rounded-4xl p-7 shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center">
                        <LogOut
                            size={28}
                            className="text-red-500"
                        />
                    </div>

                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center"
                    >
                        <X size={20} />
                    </button>
                </div>

                <h2 className="text-[24px] font-bold mt-6">
                    Logout?
                </h2>

                <p className="text-slate-500 mt-2 leading-7">
                    Anda yakin ingin keluar dari
                    sistem administrasi perumahan?
                </p>

                <div className="flex gap-3 mt-8">
                    <button
                        onClick={onClose}
                        className="flex-1 h-12.5 rounded-2xl border border-slate-200 font-medium hover:bg-slate-50"
                    >
                        Batal
                    </button>

                    <button
                        onClick={onConfirm}
                        className="flex-1 h-12.5 rounded-2xl bg-red-500 text-white font-medium hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}