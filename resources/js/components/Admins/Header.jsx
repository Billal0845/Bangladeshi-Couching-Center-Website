import React from "react";

function Header() {
    return (
        <>
            <header className="dark:bg-slate-950 dark:border-b dark:border-gray-700 bg-white shadow-sm sticky top-0">
                <div className="flex items-center justify-between px-4 h-16">
                    <div className="flex items-center">
                        <h1 className="text-2xl pl-3 font-bold text-gray-800 dark:text-gray-300">
                            Dashboard
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="hidden sm:block text-sm text-gray-600 dark:text-gray-300">
                            John Doe
                        </span>
                        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                            JD
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}

export default Header;
