
import { useState, useEffect } from "react";
import { Search, UserRound, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { API_URL } from "../config";
function Inactivestudents() {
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

  const InactiveStudents = students.filter(
    (student) =>
      student.status === "Inactive" &&
      (student.name || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full rounded-xl border border-[#e5e1d2] bg-[#fffefa] p-4 sm:p-6">

     

      <Link
        to="/"
        className="mb-4 flex w-fit items-center gap-2  px-4 py-2.5 text-sm font-medium text-[#62664c] transition duration-300 hover:bg-[#eeede3]"
      >
        <ArrowLeft size={18} />
     
      </Link>

 

      <h1 className="mb-5 text-xl font-semibold text-[#414632] sm:text-2xl">
        Inactive Students
      </h1>

   

      <div className="mb-5 flex items-center gap-2 rounded-lg border border-[#dedbc9] px-3 transition-colors duration-300 focus-within:border-[#737b4b]">

        <Search size={18} className="shrink-0 text-[#858b5c]" />

        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full min-w-0 p-3 text-sm text-[#414632] outline-none"
        />

      </div>

      <div className="space-y-3">

        {InactiveStudents.map((student) => (

          <div
            key={student._id}
            className="flex flex-col gap-3 rounded-lg border border-[#e5e1d2] bg-[#faf9f3] p-4 transition duration-300 hover:bg-[#f1f0e6] sm:flex-row sm:items-center sm:justify-between"
          >


            <div className="flex min-w-0 items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eeede3]">
                <UserRound size={20} className="text-[#737b4b]" />
              </div>

              <div className="min-w-0">
                <h2 className="break-words font-semibold text-[#414632]">
                  {student.name}
                </h2>

                <p className="text-xs text-[#858b5c]">
                  ID: {student.studentId}
                </p>
              </div>

            </div>

           

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#62664c] sm:justify-end">

              <p>
                <span className="font-medium">Course:</span> {student.course}
              </p>

              <p>
                <span className="font-medium">Batch:</span> {student.batch}
              </p>

              <span className="w-fit rounded-full bg-[#f5ece6] px-3 py-1 text-xs font-medium text-[#9a7867]">
                Inactive
              </span>

            </div>

          </div>

        ))}


        {InactiveStudents.length === 0 && (
          <p className="py-8 text-center text-sm text-[#858675]">
            No inactive students found.
          </p>
        )}

      </div>

    </div>
  );
}

export default Inactivestudents;
