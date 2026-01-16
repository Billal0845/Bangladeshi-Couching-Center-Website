import React from "react";
import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Hero from "@/Components/Hero";
import JoinCourses from "@/Components/JoinCourses";
import Footer from "@/Components/Footer";
import Summary from "../components/Summary";
import Courses from "../components/Courses";
import FloatingContacts from "../components/FloatingContacts";
import StudentComments from "../components/StudentComments";
import FreeClass from "../components/FreeClass";

export default function Home({ stats }) {
    return (
        <>
            <Head title="Tarek's English Care" />

            <div className="bg-slate-800 ">
                <div className="">
                    <Navbar />
                    <FloatingContacts />
                    <Hero stats={stats} />
                    <Summary />
                    <Courses />
                    <StudentComments />
                    <FreeClass />
                    <JoinCourses />
                    <Footer />
                </div>
            </div>
        </>
    );
}
