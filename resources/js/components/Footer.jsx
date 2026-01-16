import React from "react";
import { Link } from "@inertiajs/react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 mt-20 relative overflow-hidden">
            {/* Soft gradient glow */}
            <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-teal-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    {/* Company Info */}
                    <div className="md:col-span-1">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-50 h-40 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">
                                    <img src="/images/nav-logo.png" alt="" />
                                </span>
                            </div>
                            <span className="text-lg font-bold text-white">
                                তারেক'স অ্যাডমিশন কেয়ার
                            </span>
                        </div>
                        <p className="text-sm text-gray-400 mb-6">
                            মানসম্মত অনলাইন কোর্সের মাধ্যমে শিক্ষার্থীদের
                            সক্ষমতা বাড়ানো এবং তাদের ক্যারিয়ার উন্নয়ন।
                        </p>
                        {/* Social Media Icons */}
                        <div className="flex space-x-4">
                            <a
                                href="#"
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-500 transition"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-500 transition"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-500 transition"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">
                            দ্রুত লিঙ্ক
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    href="/about"
                                    className="hover:text-teal-400 transition text-sm"
                                >
                                    আমাদের সম্পর্কে
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/courses"
                                    className="hover:text-teal-400 transition text-sm"
                                >
                                    আমাদের কোর্স
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/mentors"
                                    className="hover:text-teal-400 transition text-sm"
                                >
                                    আমাদের শিক্ষকবৃন্দ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/pricing"
                                    className="hover:text-teal-400 transition text-sm"
                                >
                                    মূল্য পরিকল্পনা
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="hover:text-teal-400 transition text-sm"
                                >
                                    যোগাযোগ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">
                            উপকরণ
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    href="/blog"
                                    className="hover:text-teal-400 transition text-sm"
                                >
                                    ব্লগ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/faq"
                                    className="hover:text-teal-400 transition text-sm"
                                >
                                    প্রায়শই জিজ্ঞাস্য
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/support"
                                    className="hover:text-teal-400 transition text-sm"
                                >
                                    সহায়তা কেন্দ্র
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/careers"
                                    className="hover:text-teal-400 transition text-sm"
                                >
                                    চাকরি সুযোগ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">
                            নিউজলেটার
                        </h3>
                        <p className="text-sm text-gray-400 mb-4">
                            সর্বশেষ আপডেট এবং বিশেষ অফার পেতে সাবস্ক্রাইব করুন।
                        </p>
                        <form className="space-y-3">
                            <input
                                type="email"
                                placeholder="আপনার ইমেইল লিখুন"
                                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:border-teal-500 focus:outline-none text-white text-sm"
                            />
                            <button
                                type="submit"
                                className="w-full bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition font-medium text-sm"
                            >
                                সাবস্ক্রাইব করুন
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-sm text-gray-500">
                            © 2024 তারেক'স অ্যাডমিশন কেয়ার। সমস্ত অধিকার
                            সংরক্ষিত।
                        </p>
                        <div className="flex space-x-6">
                            <Link
                                href="/privacy"
                                className="text-sm text-gray-500 hover:text-teal-400 transition"
                            >
                                গোপনীয়তা নীতি
                            </Link>
                            <Link
                                href="/terms"
                                className="text-sm text-gray-500 hover:text-teal-400 transition"
                            >
                                শর্তাবলী
                            </Link>
                            <Link
                                href="/cookies"
                                className="text-sm text-gray-500 hover:text-teal-400 transition"
                            >
                                কুকি নীতি
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
