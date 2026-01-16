import React from "react";
import AdminLayout from "../../layouts/AdminLayout";

function Dashboard() {
    const generateDivs = (count) => {
        const divs = [];
        for (let i = 0; i < count; i++) {
            divs.push(
                <div
                    key={i}
                    className="flex flex-col bg-white dark:bg-slate-800 shadow-sm border dark:border-gray-600 border-slate-200 rounded-lg"
                >
                    <div className="p-4">
                        <h5 className="mb-2 text-slate-800 dark:text-gray-200 text-xl font-semibold">
                            Website Review Check Update from Our Team in San
                            Francisco
                        </h5>
                        <p className="text-slate-600 dark:text-gray-400 leading-normal font-light">
                            The place is close to Barceloneta Beach and bus stop
                            just 2 min by walk and near to Naviglio where you
                            can enjoy the main night life in Barcelona.
                        </p>

                        <button
                            className="rounded-md dark:hover:bg-slate-700 dark:hover:cursor-pointer hover:cursor-pointer bg-slate-800 dark:bg-slate-600 py-2 px-4 mt-6 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                            type="button"
                        >
                            Read more
                        </button>
                    </div>
                </div>
            );
        }
        return divs;
    };

    return (
        <>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                {generateDivs(10)}
            </div>
        </>
    );
}
Dashboard.layout = (page) => <AdminLayout children={page} title="Dashboard" />;

export default Dashboard;
