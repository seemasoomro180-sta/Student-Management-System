
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Users, UserCheck, UserX, UserPlus, ArrowRight } from "lucide-react";
import { API_URL } from "../config";
function Dashboard() {

    const [students, setStudents] = useState([]);

    useEffect(() => {
        async function getStudents() {
            try {
                const response = await fetch(
             `${API_URL}/api/students`
                );

                const data = await response.json();

                setStudents(data);
            } catch (error) {
                console.log("Error fetching students:", error);
            }
        }

        getStudents();
    }, []);

    const totalStudents = students.length;

    const activeStudents = students.filter(
        student => student.status === "Active"
    ).length;

    const inactiveStudents = students.filter(
        student => student.status === "Inactive"
    ).length;

    return (

        <div className="min-h-full w-full bg-[#f6f4eb] p-3 sm:p-5 md:p-7">

            <div className="mx-auto max-w-7xl space-y-8">

                <div>
                    

                    

                    <p className="mt-2 text-sm text-[#858675] sm:text-base">
                        Welcome to your student management dashboard.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    <Link to="/students" className="block">
                        <div className="h-full rounded-2xl border border-[#e5e1d2] bg-[#fffefa] p-5 transition hover:-translate-y-1 hover:border-[#a5a985] hover:shadow-md sm:p-6">

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[#858675]">
                                        Total Students
                                    </p>

                                    <h2 className="mt-3 text-3xl font-bold text-[#414632]">
                                        {totalStudents}
                                    </h2>
                                </div>

                                <div className="rounded-xl bg-[#eeede3] p-3">
                                    <Users size={25} className="text-[#737b4b]" />
                                </div>
                            </div>

                            <div className="mt-5 flex items-center justify-between">
                                <span className="text-sm font-medium text-[#737b4b]">
                                    View Students
                                </span>
                                <ArrowRight size={18} className="text-[#737b4b]" />
                            </div>

                        </div>
                    </Link>

                    <Link to="/Activestudents" className="block">
                        <div className="h-full rounded-2xl border border-[#e5e1d2] bg-[#fffefa] p-5 transition hover:-translate-y-1 hover:border-[#a5a985] hover:shadow-md sm:p-6">

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[#858675]">
                                        Active Students
                                    </p>

                                    <h2 className="mt-3 text-3xl font-bold text-[#737b4b]">
                                        {activeStudents}
                                    </h2>
                                </div>

                                <div className="rounded-xl bg-[#eff0e5] p-3">
                                    <UserCheck size={25} className="text-[#737b4b]" />
                                </div>
                            </div>

                            <div className="mt-5 flex items-center justify-between">
                                <span className="text-sm font-medium text-[#737b4b]">
                                    View Active Students
                                </span>
                                <ArrowRight size={18} className="text-[#737b4b]" />
                            </div>

                        </div>
                    </Link>

                    <Link to="/Inactivestudents" className="block sm:col-span-2 lg:col-span-1">
                        <div className="h-full rounded-2xl border border-[#e5e1d2] bg-[#fffefa] p-5 transition hover:-translate-y-1 hover:border-[#c9a99a] hover:shadow-md sm:p-6">

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[#858675]">
                                        Inactive Students
                                    </p>

                                    <h2 className="mt-3 text-3xl font-bold text-[#9a7867]">
                                        {inactiveStudents}
                                    </h2>
                                </div>

                                <div className="rounded-xl bg-[#f5ece6] p-3">
                                    <UserX size={25} className="text-[#9a7867]" />
                                </div>
                            </div>

                            <div className="mt-5 flex items-center justify-between">
                                <span className="text-sm font-medium text-[#9a7867]">
                                    View Inactive Students
                                </span>
                                <ArrowRight size={18} className="text-[#9a7867]" />
                            </div>

                        </div>
                    </Link>

                </div>

                <div className="rounded-2xl border border-[#e5e1d2] bg-[#fffefa] p-5 sm:p-7">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <h2 className="text-lg font-semibold text-[#414632] sm:text-xl">
                                Student Management
                            </h2>

                            <p className="mt-2 text-sm text-[#858675]">
                                Register a new student and add their information to the system.
                            </p>
                        </div>

                        <Link
                            to="/addstudent"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#737b4b] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#60683d] sm:w-auto"
                        >
                            <UserPlus size={18} />
                            Add New Student
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
