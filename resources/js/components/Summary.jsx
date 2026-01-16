import React from "react";
import { FaPeopleRoof } from "react-icons/fa6";
import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { RiTeamLine } from "react-icons/ri";
import { GrAchievement } from "react-icons/gr";

function Summary() {
    return (
        <>
            <div className="  border-sm border-b border-gray-400 py-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 p-10 gap-4">
                <div className="flex flex-col justify-center items-center bg-violet-700 gap-4 rounded-lg p-4 transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer">
                    <FaPeopleRoof
                        className="border-2 p-2 bg-yellow-500 rounded-full transition-transform duration-300 ease-in-out hover:scale-110"
                        size={80}
                    />
                    <h1 className="text-2xl text-white text-center font-bold">
                        100K+ শিক্ষার্থী
                    </h1>
                </div>
                <div className="flex-col flex rounded-lg bg-[#5366C2] justify-center items-center gap-4 p-4 transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer">
                    <LiaChalkboardTeacherSolid
                        className="border-2 p-2 bg-yellow-500 rounded-full transition-transform duration-300 ease-in-out hover:scale-110"
                        size={80}
                    />
                    <h1 className="text-2xl text-white text-center font-bold">
                        10+ সার্টিফাইড টিচার্স
                    </h1>
                </div>
                <div className="flex-col flex bg-red-700 rounded-lg justify-center items-center gap-4 p-4 transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer">
                    <RiTeamLine
                        className="border-2 p-2 bg-yellow-500 rounded-full transition-transform duration-300 ease-in-out hover:scale-110"
                        size={80}
                    />
                    <h1 className="text-2xl text-white text-center font-bold">
                        10+ কমপ্লিটেড ব্যাচ
                    </h1>
                </div>
                <div className="flex-col rounded-lg bg-green-700 flex justify-center items-center gap-4 p-4 transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer">
                    <GrAchievement
                        className="border-2 p-2 bg-yellow-500 rounded-full transition-transform duration-300 ease-in-out hover:scale-110"
                        size={80}
                    />
                    <h1 className="text-2xl text-white text-center font-bold">
                        60% সাকসেস স্কোর
                    </h1>
                </div>
            </div>
        </>
    );
}

export default Summary;
