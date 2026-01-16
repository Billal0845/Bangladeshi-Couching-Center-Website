import React from "react";
import { BsArrowLeftCircleFill } from "react-icons/bs";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoHome } from "react-icons/io5";
import { GrUserManager } from "react-icons/gr";
import { BsNewspaper } from "react-icons/bs";
import { MdSettings } from "react-icons/md";
import { MdLightMode } from "react-icons/md";
import { Link } from "@inertiajs/react";

function Sidebar({ collapsed, setCollapsed, darkMode, setDarkMode }) {
    return (
        <>
            <aside
                className={`dark:bg-slate-950 dark:text-white sticky top-0 left-0 h-full bg-white border-r border-gray-300 dark:border-gray-700 shadow-sm transform transition-all duration-300
          ${collapsed ? "w-12 hover:w-48" : "w-48"} 
          lg:static`}
            >
                {/* Sidebar Header */}
                <div className="flex dark:text-white items-center justify-between px-2 h-16 border-b border-gray-300 dark:border-gray-700">
                    {!collapsed && (
                        <h2 className="text-xl dark:text-gray-300 font-bold text-gray-800">
                            MyApp
                        </h2>
                    )}

                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                        {collapsed ? (
                            <GiHamburgerMenu size={24} />
                        ) : (
                            <BsArrowLeftCircleFill size={24} />
                        )}
                    </button>
                </div>

                {/* Menu Items */}
                <nav className="py-1 px-0 flex flex-col gap-2 group">
                    {[
                        { icon: <IoHome size={20} />, label: "Dashboard" },
                        {
                            icon: <GrUserManager size={20} />,
                            label: "Users",
                        },
                        {
                            icon: <BsNewspaper size={20} />,
                            label: "Reports",
                        },
                        {
                            icon: <MdSettings size={20} />,
                            label: "Settings",
                        },
                    ].map((item, idx) => (
                        <Link
                            key={idx}
                            href="#"
                            className="flex dark:text-gray-300 items-center gap-1 px-3 py-1 text-gray-700 rounded hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors overflow-hidden"
                        >
                            <span>{item.icon}</span>
                            <span
                                className={`transition-all duration-300 whitespace-nowrap ${
                                    collapsed
                                        ? "opacity-0 -translate-x-8 group-hover:opacity-100 group-hover:translate-x-0"
                                        : ""
                                }`}
                            >
                                {item.label}
                            </span>
                        </Link>
                    ))}

                    <button
                        onClick={() => {
                            setDarkMode(!darkMode);
                        }}
                        className="px-3 py-1 items-center text-gray-700 rounded flex gap-1 dark:text-gray-300 duration-300 whitespace-nowrap hover:cursor-pointer hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors overflow-hidden"
                    >
                        <span>
                            <MdLightMode size={20} />
                        </span>
                        <span
                            className={`transition-all duration-300 whitespace-nowrap ${
                                collapsed
                                    ? "opacity-0 -translate-x-8 group-hover:opacity-100 group-hover:translate-x-0"
                                    : ""
                            }`}
                        >
                            Theme
                        </span>
                    </button>
                </nav>
            </aside>
        </>
    );
}

export default Sidebar;
