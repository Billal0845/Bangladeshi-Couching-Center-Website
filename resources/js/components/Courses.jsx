import React from "react";

function Courses() {
    return (
        <>
            <section className="courses bg-linear-to-br from-rose-900 to-orange-700 p-5  ">
                <h1 className="text-4xl my-4 text-center text-white font-bold">
                    আমাদের জনপ্রিয় অফলাইন কোর্সসমূহ
                </h1>
                <div className="grid grid-cols-1 my-10 justify-center items-center gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {/* HSC Admission Card */}
                    <div className=" flex flex-col  bg-white  shadow-sm border border-slate-200 rounded-lg ">
                        <div className=" object-contain aspect-auto  overflow-hidden text-white rounded-md">
                            <img src="images/courses.png" alt="card-image" />
                        </div>
                        <div className="p-4">
                            <h6 className="mb-2 text-slate-800 text-xl font-semibold">
                                এইচএসসি এডমিশন প্রস্তুতি
                            </h6>
                            <p className="text-slate-600 leading-normal font-light">
                                সেরা কলেজে ভর্তির জন্য সম্পূর্ণ গাইডলাইন, ভর্তি
                                পরীক্ষার প্রস্তুতি এবং কাউন্সেলিং।
                            </p>
                        </div>
                        <div className="px-4 pb-4 pt-0 mt-2">
                            <button
                                className="rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                                type="button"
                            >
                                বিস্তারিত দেখুন
                            </button>
                        </div>
                    </div>

                    {/* Job Coaching Card */}
                    <div className=" flex flex-col  bg-white shadow-sm border border-slate-200 rounded-lg ">
                        <div className=" object-contain aspect-auto overflow-hidden text-white rounded-md">
                            <img src="images/courses.png" alt="card-image" />
                        </div>
                        <div className="p-4">
                            <h6 className="mb-2 text-slate-800 text-xl font-semibold">
                                জব কোচিং ও ক্যারিয়ার গাইডেন্স
                            </h6>
                            <p className="text-slate-600 leading-normal font-light">
                                সিভি তৈরি, ইন্টারভিউ প্রস্তুতি এবং ক্যারিয়ার
                                প্ল্যানিংয়ে এক্সপার্ট গাইডেন্স।
                            </p>
                        </div>
                        <div className="px-4 pb-4 pt-0 mt-2">
                            <button
                                className="rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                                type="button"
                            >
                                বিস্তারিত দেখুন
                            </button>
                        </div>
                    </div>

                    {/* BCS Preparation Card */}
                    <div className=" flex flex-col  bg-white shadow-sm border border-slate-200 rounded-lg ">
                        <div className=" object-contain aspect-auto overflow-hidden text-white rounded-md">
                            <img src="images/courses.png" alt="card-image" />
                        </div>
                        <div className="p-4">
                            <h6 className="mb-2 text-slate-800 text-xl font-semibold">
                                বিসিএস প্রস্তুতি কোর্স
                            </h6>
                            <p className="text-slate-600 leading-normal font-light">
                                প্রিলি, লিখিত ও ভাইভা পরীক্ষার জন্য সম্পূর্ণ
                                প্রস্তুতি গাইডলাইন এবং মক টেস্ট।
                            </p>
                        </div>
                        <div className="px-4 pb-4 pt-0 mt-2">
                            <button
                                className="rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                                type="button"
                            >
                                বিস্তারিত দেখুন
                            </button>
                        </div>
                    </div>

                    {/* Bank Job Preparation Card */}
                    <div className=" flex flex-col  bg-white shadow-sm border border-slate-200 rounded-lg ">
                        <div className=" object-contain aspect-auto overflow-hidden text-white rounded-md">
                            <img src="images/courses.png" alt="card-image" />
                        </div>
                        <div className="p-4">
                            <h6 className="mb-2 text-slate-800 text-xl font-semibold">
                                ব্যাংক জব প্রস্তুতি
                            </h6>
                            <p className="text-slate-600 leading-normal font-light">
                                বিভিন্ন ব্যাংকের নিয়োগ পরীক্ষার জন্য সম্পূর্ণ
                                প্রস্তুতি এবং প্রশ্ন সমাধান।
                            </p>
                        </div>
                        <div className="px-4 pb-4 pt-0 mt-2">
                            <button
                                className="rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                                type="button"
                            >
                                বিস্তারিত দেখুন
                            </button>
                        </div>
                    </div>

                    {/* HSC Science Admission Card */}
                    <div className=" flex flex-col bg-white shadow-sm border border-slate-200 rounded-lg ">
                        <div className=" object-contain aspect-autooverflow-hidden text-white rounded-md">
                            <img src="images/courses.png" alt="card-image" />
                        </div>
                        <div className="p-4">
                            <h6 className="mb-2 text-slate-800 text-xl font-semibold">
                                এইচএসসি সাইন্স এডমিশন
                            </h6>
                            <p className="text-slate-600 leading-normal font-light">
                                বিজ্ঞান বিভাগে টপ কলেজে ভর্তির জন্য বিশেষায়িত
                                প্রস্তুতি এবং গাইডেন্স।
                            </p>
                        </div>
                        <div className="px-4 pb-4 pt-0 mt-2">
                            <button
                                className="rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                                type="button"
                            >
                                বিস্তারিত দেখুন
                            </button>
                        </div>
                    </div>

                    {/* Private Job Preparation Card */}
                    <div className=" flex flex-col  bg-white shadow-sm border border-slate-200 rounded-lg ">
                        <div className=" object-contain aspect-auto overflow-hidden text-white rounded-md">
                            <img src="images/courses.png" alt="card-image" />
                        </div>
                        <div className="p-4">
                            <h6 className="mb-2 text-slate-800 text-xl font-semibold">
                                প্রাইভেট জব প্রস্তুতি
                            </h6>
                            <p className="text-slate-600 leading-normal font-light">
                                কর্পোরেট ও প্রাইভেট সেক্টরের চাকরির জন্য দক্ষতা
                                উন্নয়ন এবং ইন্টারভিউ প্রস্তুতি।
                            </p>
                        </div>
                        <div className="px-4 pb-4 pt-0 mt-2">
                            <button
                                className="rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                                type="button"
                            >
                                বিস্তারিত দেখুন
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Courses;
