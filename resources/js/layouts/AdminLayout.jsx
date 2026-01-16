import React from "react";
import { useEffect, useState } from "react";
import Sidebar from "../components/Admins/Sidebar";
import Header from "../components/Admins/Header";

function AdminLayout({ children }) {
    const [collapsed, setCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    return (
        <div className={darkMode ? "dark" : ""}>
            <div className="flex h-screen bg-gray-100 dark:bg-slate-900">
                {/* Sidebar */}
                <Sidebar
                    collapsed={collapsed}
                    setCollapsed={setCollapsed}
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                />

                {/* Main Content */}
                <div className="flex-1 flex flex-col bg-gray-100 dark:bg-slate-900">
                    {/* Top Navbar */}
                    <Header />

                    <main className="flex-1 overflow-y-auto p-6">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}

export default AdminLayout;
