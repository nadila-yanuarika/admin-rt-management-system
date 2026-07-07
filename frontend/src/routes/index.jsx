import { createBrowserRouter, Navigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayout from "../layouts/AuthLayout";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Residents from "../pages/Residents";
import Houses from "../pages/Houses";
import Payments from "../pages/Payments";
import Expenses from "../pages/Expenses";
import Reports from "../pages/Reports";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/login" replace />,
    },
    {
        path: "/login",
        element: <AuthLayout />,
        children: [
            {
                index: true,
                element: <Login />,
            },
        ],
    },
    {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
            {
                index: true,
                element: <Dashboard />,
            },
            {
                path: "residents",
                element: <Residents />,
            },
            {
                path: "houses",
                element: <Houses />,
            },
            {
                path: "payments",
                element: <Payments />,
            },
            {
                path: "expenses",
                element: <Expenses />,
            },
            {
                path: "reports",
                element: <Reports />,
            },
        ],
    },
]);