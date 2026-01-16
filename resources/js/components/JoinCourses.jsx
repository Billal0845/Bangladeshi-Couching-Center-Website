import React from "react";
import { Link } from "@inertiajs/react";

const JoinCourses = () => {
    return (
        <section className="bg-teal-600 py-16 mt-16  ">
            {/* Soft gradient glows */}

            <div className="  px-6 ">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Network Animation */}
                    <div className="relative">
                        <div className="absolute -top-8 -left-8 w-32 h-32 bg-teal-500 rounded-full opacity-50"></div>

                        {/* Central Circle with Connected Nodes */}
                        <div className="relative bg-teal-500 rounded-full w-64 h-64 flex items-center justify-center mx-auto">
                            {/* Top Right Node */}
                            <div className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                                    <img
                                        src="https://i.pravatar.cc/150?img=1"
                                        alt="User"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Top Left Node */}
                            <div className="absolute top-8 -left-8 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                                    <img
                                        src="https://i.pravatar.cc/150?img=2"
                                        alt="User"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Bottom Left Node */}
                            <div className="absolute -bottom-4 left-8 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                                    <img
                                        src="https://i.pravatar.cc/150?img=3"
                                        alt="User"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Bottom Right Node */}
                            <div className="absolute bottom-16 -right-8 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                                    <img
                                        src="https://i.pravatar.cc/150?img=4"
                                        alt="User"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Small Bottom Node */}
                            <div className="absolute -bottom-8 right-16 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                                <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden">
                                    <img
                                        src="https://i.pravatar.cc/150?img=5"
                                        alt="User"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Decorative Dots */}
                        <div className="absolute top-0 left-0">
                            <svg
                                className="w-24 h-24 text-yellow-400"
                                viewBox="0 0 100 100"
                            >
                                <circle
                                    cx="20"
                                    cy="20"
                                    r="3"
                                    fill="currentColor"
                                />
                                <circle
                                    cx="40"
                                    cy="15"
                                    r="3"
                                    fill="currentColor"
                                />
                                <circle
                                    cx="60"
                                    cy="25"
                                    r="3"
                                    fill="currentColor"
                                />
                            </svg>
                        </div>

                        {/* Description Box */}
                        <div className="mt-8 text-white">
                            <div className="bg-yellow-400 w-48 h-2 rounded-full mb-4"></div>
                            <p className="text-sm mb-2">
                                Welcome to our online course selling website! We
                                offer a wide range of courses to help you
                                develop new skills and advance your career.
                            </p>
                        </div>
                    </div>

                    {/* Right Side - CTA Card */}
                    <div>
                        <div className="bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-3xl p-8 relative">
                            <img
                                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=300&fit=crop"
                                alt="Student with laptop"
                                className="rounded-2xl w-full h-64 object-cover mb-6 shadow-lg"
                            />
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">
                                Join Our Course
                            </h2>
                            <p className="text-gray-700 mb-6">
                                Welcome to our online course selling website! We
                                offer a wide range of courses to help you
                                develop.
                            </p>
                            <Link
                                href="/courses"
                                className="inline-block bg-white text-teal-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition shadow-md"
                            >
                                Get Start
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JoinCourses;
