import { useState, useEffect, useRef } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { FaFacebookMessenger } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { RiMessage3Fill } from "react-icons/ri";

const FloatingContacts = () => {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div ref={ref} className="fixed bottom-10 right-6 z-50">
            {/* Contact icons */}
            <div
                className={`flex flex-col items-end space-y-3 mb-3 transition-all duration-300 ${
                    open
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4 pointer-events-none"
                }`}
            >
                {/* Phone */}
                <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center shadow-lg hover:scale-110 transition"
                >
                    <FaPhoneAlt className="text-white text-xl" />
                </a>

                {/* Messenger */}
                <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center shadow-lg hover:scale-110 transition"
                >
                    <FaFacebookMessenger className="text-white text-xl" />
                </a>

                {/* Instagram */}
                <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-linear-to-tr from-purple-600 to-pink-500 flex items-center justify-center shadow-lg hover:scale-110 transition"
                >
                    <FaInstagram className="text-white text-xl" />
                </a>
            </div>

            {/* Main FAB button */}
            <button
                onClick={() => setOpen(!open)}
                className="w-12 h-12 rounded-full bg-red-600 shadow-xl flex items-center justify-center text-white hover:scale-105 transition"
            >
                {open ? (
                    <IoClose size={30} />
                ) : (
                    <span className="text-3xl ">
                        <RiMessage3Fill />
                    </span>
                )}
            </button>
        </div>
    );
};

export default FloatingContacts;
