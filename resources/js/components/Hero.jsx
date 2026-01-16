import React, { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";

const Hero = ({}) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Trigger animation after component mounts
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 500); // Small delay to ensure smooth animation

        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="grid grid-cols-1 border-sm pt-5 border-gray-50 sm:grid-cols-2 overflow-hidden">
            {/* Left Div - Slides in from left */}
            <div
                className={`flex flex-col justify-center p-10 transition-all duration-1000 ease-out ${
                    isVisible ? "translate-x-0 " : "-translate-x-full"
                }`}
                style={{ fontFamily: "Hind Siliguri, sans-serif" }}
            >
                <p className="text-3xl font-bold text-red-500">
                    ❛❛ভর্তি ভুলে ভয় নয়, প্রস্তুতি হোক সঠিক পথেই… ❞
                </p>
                <p
                    className="text-xl mt-10 text-gray-200"
                    style={{ fontFamily: "Hind Siliguri, sans-serif" }}
                >
                    শেখা যেন হয় সহজ, স্বাভাবিক ও চাপমুক্ত—এই লক্ষ্যেই আমাদের
                    পথচলা। একজন শিক্ষার্থী যেভাবে ধীরে ধীরে বুঝে ও অনুসরণ করে
                    শেখে, ঠিক সেই মানবিক পদ্ধতিতেই আমরা ভর্তি প্রস্তুতির কোর্স
                    সাজিয়েছি।
                </p>
                <br />
                <p className="text-yellow-400 text-xl">এখানে—</p>
                <ul className="list-disc ml-4 text-xl">
                    <li className="text-yellow-400">কঠিন বিষয়ও সহজ হয়</li>
                    <li className="text-yellow-400">
                        পরিকল্পিত নোট ও স্টাডি প্ল্যান থাকে
                    </li>
                    <li className="text-yellow-400">
                        ব্যক্তিগত মনোযোগে দ্রুত উন্নতি হয়
                    </li>
                </ul>
                <p className="text-gray-100 mt-6 text-xl font-bold">
                    তারেক'স অ্যাডমিশন কেয়ার — তোমার প্রস্তুতির আত্মবিশ্বাসী
                    সঙ্গী।
                </p>
                <div className="flex justify-center gap-4 items-center mt-5">
                    <Link
                        href={"/"}
                        className="transition-transform duration-300 ease-in-out hover:scale-110 px-2 py-2 text-black bg-white font-bold rounded-lg text-xl hover:text-white hover:bg-green-500"
                    >
                        Contact Us
                    </Link>
                    <Link className="transition-transform duration-300 ease-in-out hover:scale-110 px-2 py-2 bg-yellow-500 rounded-lg text-xl text-black font-bold hover:bg-yellow-300 hover:text-red-600">
                        Enroll Now
                    </Link>
                </div>
            </div>

            {/* Right Div - Slides in from right */}
            <div
                className={`flex justify-center items-center max-h-[90vh] transition-all duration-1000 ease-out ${
                    isVisible ? "translate-x-0" : "translate-x-full "
                }`}
            >
                <img
                    src="/images/carousel.png"
                    alt="Hero Image"
                    className="object-contain w-7/10 overflow-hidden"
                />
            </div>
        </section>
    );
};

export default Hero;
