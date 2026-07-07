import {
    LayoutDashboard,
    Users,
    House,
    Wallet,
    ReceiptText,
    BarChart3,
    Building2,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menus = [
    {
        name: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard",
    },
    {
        name: "Penghuni",
        icon: Users,
        path: "/dashboard/residents",
    },
    {
        name: "Rumah",
        icon: House,
        path: "/dashboard/houses",
    },
    {
        name: "Pembayaran",
        icon: Wallet,
        path: "/dashboard/payments",
    },
    {
        name: "Pengeluaran",
        icon: ReceiptText,
        path: "/dashboard/expenses",
    },
    {
        name: "Laporan",
        icon: BarChart3,
        path: "/dashboard/reports",
    },
];

export default function Sidebar() {
    return (
        <aside className="fixed top-0 left-0 h-screen w-70 bg-white border-r border-gray-200 flex flex-col">
            <div className="px-6 py-5 mb-5">
                <div className="flex gap-4 items-center">
                    <div className="bg-blue-600 w-13 h-13 rounded-3xl flex items-center justify-center">
                        <Building2 className="text-white" size={28} />
                    </div>

                    <div>
                        <h1 className="font-bold text-xl">Admin RT</h1>
                        <p className="text-gray-500 text-sm">
                            Sistem Perumahan
                        </p>
                    </div>
                </div>
            </div>

            <div className="px-6">
                <p className="text-gray-400 mb-6 text-sm">
                    Manajemen
                </p>

                <div className="space-y-0.5">
                    {menus.map((menu) => {
                        const Icon = menu.icon;

                        return (
                            <NavLink
                                key={menu.name}
                                to={menu.path}
                                end={menu.path === "/dashboard"}
                                className={({ isActive }) =>
                                    `w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm transition ${isActive
                                        ? "bg-blue-50 text-blue-700 font-semibold"
                                        : "hover:bg-gray-100 text-gray-700"
                                    }`
                                }
                            >
                                <Icon size={22} />
                                {menu.name}
                            </NavLink>
                        );
                    })}
                </div>
            </div>

            <div className="mt-auto p-6 text-gray-400 text-sm border-t border-gray-200">
                RT 05 / RW 03
            </div>
        </aside>
    );
}