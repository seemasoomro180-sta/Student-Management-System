
import { useState, useEffect } from "react";
import { Search, Plus, Trash2, Pencil, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { API_URL } from "../config";

function Students() {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [course, setCourse] = useState("All");
    const [batch, setBatch] = useState("All");
    const [editStudent, setEditStudent] = useState(null);

    async function getStudents() {
        try {
            const response = await fetch(`${API_URL}/api/students`);

            if (!response.ok) {
                throw new Error("Unable to fetch students.");
            }

            const data = await response.json();
            setStudents(data);

        } catch (error) {
            console.error(error);
        }
    }

    async function remove(student) {
        try {
            const response = await fetch(
                `${API_URL}/api/students/${student._id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Student could not be deleted.");
            }

            setStudents((prevStudents) =>
                prevStudents.filter((s) => s._id !== student._id)
            );

        } catch (error) {
            alert(error.message);
        }
    }

    async function updateStudent() {
        try {
            const response = await fetch(
                `${API_URL}/api/students/${editStudent._id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(editStudent)
                }
            );

            if (!response.ok) {
                throw new Error("Student could not be updated.");
            }

            setStudents((prevStudents) =>
                prevStudents.map((s) =>
                    s._id === editStudent._id ? editStudent : s
                )
            );

            setEditStudent(null);
            alert("Student Updated!");

        } catch (error) {
            alert(error.message);
        }
    }

    useEffect(() => {
        getStudents();
    }, []);

    return (
        <div className="min-h-screen w-full bg-[#f6f4eb] p-3 sm:p-5 md:p-7">

            <div className="mx-auto w-full max-w-7xl">

                <div className="flex flex-col gap-4 px-2 py-3 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                        <Link
                            to="/"
                            className="mb-3 flex w-fit items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#62664c] transition hover:bg-[#eeede3]"
                        >
                            <ArrowLeft size={18} />
                        </Link>

                        <h1 className="text-2xl font-bold text-[#414632] sm:text-3xl">
                            Students Page
                        </h1>

                    </div>

                    <Link
                        to="/addstudent"
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#737b4b] px-4 py-3 text-white transition hover:bg-[#60683d] sm:w-auto"
                    >
                        Add Student
                        <Plus size={18} />
                    </Link>

                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-[#e5e1d2] bg-[#fffefa] p-4 sm:grid-cols-2 lg:grid-cols-4">

                    <div className="flex min-w-0 items-center gap-2 rounded-lg border border-[#dedbc9] px-3">

                        <Search size={18} className="shrink-0 text-[#858b5c]" />

                        <input
                            type="text"
                            placeholder="Search student..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full min-w-0 p-2.5 text-sm text-[#414632] outline-none"
                        />

                    </div>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full rounded-lg border border-[#dedbc9] bg-[#fffefa] p-2.5 text-sm text-[#414632] outline-none focus:border-[#737b4b]"
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    <select
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="w-full rounded-lg border border-[#dedbc9] bg-[#fffefa] p-2.5 text-sm text-[#414632] outline-none focus:border-[#737b4b]"
                    >
                        <option value="All">All Courses</option>
                        <option value="Web Development">Web Development</option>
                        <option value="Python">Python</option>
                        <option value="Graphic Designing">Graphic Designing</option>
                        <option value="MS Office">MS Office</option>
                    </select>

                    <select
                        value={batch}
                        onChange={(e) => setBatch(e.target.value)}
                        className="w-full rounded-lg border border-[#dedbc9] bg-[#fffefa] p-2.5 text-sm text-[#414632] outline-none focus:border-[#737b4b]"
                    >
                        <option value="All">All Batches</option>
                        <option value="Morning">Morning</option>
                        <option value="Evening">Evening</option>
                        <option value="Weekend">Weekend</option>
                    </select>

                </div>

                <div className="mt-5 w-full overflow-hidden rounded-xl border border-[#e5e1d2] bg-[#fffefa]">

                    <div className="w-full overflow-x-auto">

                        <table className="w-full min-w-[700px] text-left text-sm">

                            <thead className="bg-[#eeede3] text-[#62664c]">

                                <tr>
                                    <th className="p-4">Student ID</th>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Course</th>
                                    <th className="p-4">Batch</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {students
                                    .filter((student) => {

                                        return (
                                            student.name.toLowerCase().includes(search.toLowerCase()) &&
                                            (status === "All" || student.status === status) &&
                                            (course === "All" || student.course === course) &&
                                            (batch === "All" || student.batch === batch)
                                        );

                                    })

                                    .map((student) => (

                                        <tr
                                            key={student._id}
                                            className="border-t border-[#eeece2] text-[#62664c] transition hover:bg-[#faf9f3]"
                                        >

                                            <td className="p-4">{student.studentId}</td>

                                            <td className="p-4 font-medium text-[#414632]">
                                                {student.name}
                                            </td>

                                            <td className="p-4">{student.course}</td>

                                            <td className="p-4">{student.batch}</td>

                                            <td className="p-4">

                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                        student.status === "Active"
                                                            ? "bg-[#eff0e5] text-[#687344]"
                                                            : "bg-[#f5ece6] text-[#9a7867]"
                                                    }`}
                                                >
                                                    {student.status}
                                                </span>

                                            </td>

                                            <td className="p-4">

                                                <div className="flex items-center gap-3">

                                                    <button
                                                        onClick={() => setEditStudent(student)}
                                                        className="text-[#737b4b] hover:text-[#414632]"
                                                        title="Edit Student"
                                                    >
                                                        <Pencil size={18} />
                                                    </button>

                                                    <button
                                                        onClick={() => remove(student)}
                                                        className="text-[#a47765] hover:text-red-700"
                                                        title="Delete Student"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>

                                                    <Link
                                                        to="/Studentsdetails"
                                                        state={{ student: student }}
                                                        className="whitespace-nowrap rounded-lg bg-[#737b4b] px-3 py-2 text-xs text-white transition hover:bg-[#60683d]"
                                                    >
                                                        View Details
                                                    </Link>

                                                </div>

                                            </td>

                                        </tr>

                                    ))}

                            </tbody>

                        </table>

                    </div>

                    {students.length === 0 && (
                        <p className="py-8 text-center text-sm text-[#858675]">
                            No students available.
                        </p>
                    )}

                </div>

                {editStudent && (

                    <div className="mt-5 rounded-xl border border-[#e5e1d2] bg-[#fffefa] p-4 sm:p-6">

                        <h2 className="mb-5 text-xl font-semibold text-[#414632]">
                            Edit Student
                        </h2>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                            <input
                                value={editStudent.name || ""}
                                onChange={(e) =>
                                    setEditStudent({
                                        ...editStudent,
                                        name: e.target.value
                                    })
                                }
                                placeholder="Student Name"
                                className="w-full rounded-lg border border-[#dedbc9] bg-[#fffefa] p-3 text-sm outline-none focus:border-[#737b4b]"
                            />

                            <input
                                value={editStudent.fathername || ""}
                                onChange={(e) =>
                                    setEditStudent({
                                        ...editStudent,
                                        fathername: e.target.value
                                    })
                                }
                                placeholder="Father Name"
                                className="w-full rounded-lg border border-[#dedbc9] bg-[#fffefa] p-3 text-sm outline-none focus:border-[#737b4b]"
                            />

                            <input
                                value={editStudent.email || ""}
                                onChange={(e) =>
                                    setEditStudent({
                                        ...editStudent,
                                        email: e.target.value
                                    })
                                }
                                placeholder="Email"
                                className="w-full rounded-lg border border-[#dedbc9] bg-[#fffefa] p-3 text-sm outline-none focus:border-[#737b4b]"
                            />

                            <input
                                value={editStudent.phone || ""}
                                onChange={(e) =>
                                    setEditStudent({
                                        ...editStudent,
                                        phone: e.target.value
                                    })
                                }
                                placeholder="Phone"
                                className="w-full rounded-lg border border-[#dedbc9] bg-[#fffefa] p-3 text-sm outline-none focus:border-[#737b4b]"
                            />

                        </div>

                        <button
                            onClick={updateStudent}
                            className="mt-5 w-full rounded-lg bg-[#737b4b] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#60683d] sm:w-auto"
                        >
                            Save Changes
                        </button>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Students;
