import { Navigate, Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "react-toastify/dist/ReactToastify.css";

export default function DashboardLayout() {
    const token =
        localStorage.getItem("token");

    if (!token) {
        return (
            <Navigate to="/login" />
        );
    }

    return (
        <div className="min-h-screen bg-[#f6f8fb]">
            <Sidebar />

            <div className="ml-70">
                <Navbar />

                <main className="p-8">
                    <Outlet />
                </main>
            </div>

            <ToastContainer
                position="top-right"
                autoClose={2500}
                newestOnTop
                closeOnClick
                pauseOnHover
                theme="colored"
            />
        </div>
    );
}