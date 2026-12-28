
import { useLocation, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function Studentsdetails() {

    const location = useLocation();
    const student = location.state?.student;

    return (
        <div className="min-h-screen w-full bg-[#f6f4eb] p-4 sm:p-6 md:p-8">

            <div className="mx-auto max-w-4xl">

                <Link
                    to="/students"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#737b4b] hover:text-[#414632]"
                >
                    <ArrowLeft size={18} />
                 
                </Link>

                <div className="rounded-2xl border border-[#e5e1d2] bg-[#fffefa] p-5 sm:p-8">

                    <div className="mb-7 flex items-center gap-4 border-b border-[#e5e1d2] pb-6">

                        <div>
                            <h1 className="text-xl font-bold text-[#414632] sm:text-2xl">
                                Student Details
                            </h1>

                            <p className="mt-1 text-sm text-[#858675]">
                                Complete student information
                            </p>
                        </div>

                    </div>

                    {student ? (

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            

                            <div>
                                <p className="text-sm text-[#858675]">Student Name</p>
                                <p className="mt-1 font-semibold text-[#414632]">
                                    {student.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-[#858675]">Father Name</p>
                                <p className="mt-1 font-semibold text-[#414632]">
                                    {student.fathername}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-[#858675]">Email Address</p>
                                <p className="mt-1 break-words font-semibold text-[#414632]">
                                    {student.email}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-[#858675]">Phone Number</p>
                                <p className="mt-1 font-semibold text-[#414632]">
                                    {student.phone}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-[#858675]">Course</p>
                                <p className="mt-1 font-semibold text-[#414632]">
                                    {student.course}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-[#858675]">Batch</p>
                                <p className="mt-1 font-semibold text-[#414632]">
                                    {student.batch}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-[#858675]">Enrollment Date</p>
                                <p className="mt-1 font-semibold text-[#414632]">
                                    {student.enrollmentDate
                                        ? new Date(student.enrollmentDate + "T00:00:00").toLocaleDateString("en-GB")
                                        : "Not available"}
                                </p>
                            </div>

                        </div>

                    ) : (

                        <div className="py-8 text-center">
                            <p className="font-medium text-[#62664c]">
                                Student details not found.
                            </p>

                            <Link
                                to="/students"
                                className="mt-4 inline-block rounded-lg bg-[#737b4b] px-5 py-2.5 text-sm text-white hover:bg-[#60683d]"
                            >
                                Go to Students
                            </Link>
                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default Studentsdetails;
