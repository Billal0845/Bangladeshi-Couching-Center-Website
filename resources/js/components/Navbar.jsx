import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import { RiArrowDownSLine } from "react-icons/ri";

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(false);

    return (
        <nav className=" bg-slate-900 border-b z-50 border-gray-300 border-sm sticky top-0">
            <div className=" max-w-7xl mx-auto px-6 py-2">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <div className="w-30 h-15  flex items-center justify-center">
                            <img
                                src="/images/nav-logo.png"
                                alt="Hero Image"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex text-gray-100 font-bold space-x-2">
                        <div
                            className="relative cursor-pointer"
                            onMouseEnter={() => setOpenDropdown(true)}
                            onMouseLeave={() => setOpenDropdown(false)}
                        >
                            <span className="hover:text-teal-400  flex items-center gap-1 justify-between">
                                <span>Courses</span> <RiArrowDownSLine />
                            </span>

                            {/* Dropdown */}
                            {openDropdown && (
                                <ul className="absolute top-7  text-white left-0 bg-slate-700 shadow-lg rounded-md py-2 w-48 border">
                                    <li className="px-4 py-2 hover:bg-gray-100 hover:text-black cursor-pointer">
                                        <Link href="#">
                                            University Admission
                                        </Link>
                                    </li>
                                    <li className="px-4 py-2 hover:bg-gray-100 hover:text-black cursor-pointer">
                                        <Link href="#">Job Preparation</Link>
                                    </li>
                                    <li className="px-4 py-2 hover:bg-gray-100 hover:text-black cursor-pointer">
                                        <Link href="#">All Courses</Link>
                                    </li>
                                </ul>
                            )}
                        </div>
                        <Link
                            href="/mentors"
                            className="text-gray-100 font-bold  hover:text-white px-2 py-1 rounded hover:bg-teal-500  transition"
                        >
                            Mentors
                        </Link>
                        <Link
                            href="/about"
                            className="text-gray-100 font-bold  hover:text-white px-2 py-1 rounded hover:bg-teal-500 hover:bg- transition"
                        >
                            About Us
                        </Link>

                        <Link
                            href="/contact"
                            className="text-gray-100 font-bold  hover:text-white px-2 py-1 rounded hover:bg-teal-500 hover:bg- transition"
                        >
                            Contact Us
                        </Link>
                    </div>

                    {/* Login Button */}
                    <div className="flex items-center space-x-4">
                        <Link
                            href="/login"
                            className="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition"
                        >
                            Log In
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden text-gray-200"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden mt-4 overflow-hidden transition-all duration-500 ease-in-out 
        ${mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
    `}
                >
                    <div className="pb-4 space-y-3">
                        <Link
                            href="/"
                            className="block text-gray-200 font-medium py-2"
                        >
                            Home
                        </Link>
                        <Link
                            href="/about"
                            className="block text-gray-200 hover:text-teal-500 py-2"
                        >
                            About us
                        </Link>
                        <Link
                            href="/mentors"
                            className="block text-gray-200 hover:text-teal-500 py-2"
                        >
                            Mentors
                        </Link>
                        <Link
                            href="/pricing"
                            className="block text-gray-200 hover:text-teal-500 py-2"
                        >
                            Pricing
                        </Link>
                        <Link
                            href="/courses"
                            className="block text-gray-200 hover:text-teal-500 py-2"
                        >
                            Our Courses
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
