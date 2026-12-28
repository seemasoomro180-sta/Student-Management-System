
import { useState, useEffect } from "react";
import { Search, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { API_URL } from "../config";
function Activestudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getStudents();
  }, []);

  async function getStudents() {
    const response = await fetch(`${API_URL}/api/students`);
    const data = await response.json();

    setStudents(data);
  }

  const activeStudents = students.filter(
    (student) =>
      student.status === "Active" &&
      (student.name || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full rounded-xl border border-[#e5e1d2] bg-[#fffefa] p-3 transition-all duration-300 ease-in-out sm:p-5">

 

      <Link
        to="/"
        className="mb-4 flex w-fit items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[#62664c] transition duration-300 hover:bg-[#eeede3]"
      >
        <ArrowLeft size={18} />
    
      </Link>

      <h1 className="mb-5 text-xl font-semibold text-[#414632] sm:text-2xl">
        Active Students
      </h1>

  
      <div className="mb-5 flex items-center gap-2 rounded-lg border border-[#dedbc9] px-3 transition-colors duration-300 focus-within:border-[#737b4b]">
        <Search size={18} className="shrink-0 text-[#858b5c]" />

        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full min-w-0 p-2.5 text-sm text-[#414632] outline-none"
        />
      </div>

  
      <div className="grid grid-cols-1 gap-3 sm:hidden">

        {activeStudents.map((student) => (
          <div
            key={student._id}
            className="rounded-lg border border-[#e5e1d2] bg-[#faf9f3] p-4 transition-all duration-300 hover:shadow-sm"
          >
            <h2 className="mb-3 font-semibold text-[#414632]">
              {student.name}
            </h2>

            <p className="mb-2 text-sm text-[#62664c]">
              Student ID: {student.studentId}
            </p>

            <p className="mb-2 text-sm text-[#62664c]">
              Course: {student.course}
            </p>

            <p className="mb-3 text-sm text-[#62664c]">
              Batch: {student.batch}
            </p>

            <span className="rounded-full bg-[#eff0e5] px-3 py-1 text-xs font-medium text-[#687344]">
              {student.status}
            </span>
          </div>
        ))}

      </div>

    

      <div className="hidden w-full overflow-x-auto rounded-lg border border-[#e5e1d2] sm:block">

        <table className="w-full min-w-[600px] text-left text-sm">

          <thead className="bg-[#eeede3] text-[#62664c]">
            <tr>
              <th className="p-4">Student ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Course</th>
              <th className="p-4">Batch</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {activeStudents.map((student) => (
              <tr
                key={student._id}
                className="border-t border-[#eeece2] text-[#62664c] transition-colors duration-200 hover:bg-[#faf9f3]"
              >
                <td className="p-4">{student.studentId}</td>

                <td className="p-4 font-medium text-[#414632]">
                  {student.name}
                </td>

                <td className="p-4">{student.course}</td>

                <td className="p-4">{student.batch}</td>

                <td className="p-4">
                  <span className="rounded-full bg-[#eff0e5] px-3 py-1 text-xs font-medium text-[#687344]">
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {activeStudents.length === 0 && (
        <p className="py-8 text-center text-sm text-[#858675]">
          No active students found.
        </p>
      )}

    </div>
  );
}

export default Activestudents;
