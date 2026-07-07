import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import LogoutModal from "./LogoutModal";

export default function Navbar() {
    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const [openLogout, setOpenLogout] =
        useState(false);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const today =
        new Date().toLocaleDateString(
            "id-ID",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
            }
        );

    return (
        <header className="sticky top-0 bg-white border-b border-gray-200 h-20 px-9 flex items-center justify-between transition-all duration-300 z-50">
            <div>
                <h2 className="text-[20px] font-semibold text-slate-900">
                    Selamat Datang 👋
                </h2>
            </div>

            <div className="flex items-center gap-4">
                <div className="border rounded-full px-4 py-1 border-gray-200 flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center font-bold">
                        {user?.name?.charAt(0).toUpperCase() ||
                            "A"}
                    </div>

                    <div>
                        <h4 className="font-semibold text-[15px]">
                            {user?.name ||
                                "Admin RT"}
                        </h4>

                        <p className="text-xs text-gray-500">
                            Perumahan Elite
                        </p>
                    </div>
                </div>

                <button
                    onClick={() =>
                        setOpenLogout(true)
                    }
                    className="w-11 h-11 rounded-2xl border border-red-200 text-red-500 hover:bg-red-50 flex items-center justify-center transition"
                >
                    <LogOut size={20} />
                </button>
            </div>
            <LogoutModal
                open={openLogout}
                onClose={() =>
                    setOpenLogout(false)
                }
                onConfirm={handleLogout}
            />
        </header>
    );
}