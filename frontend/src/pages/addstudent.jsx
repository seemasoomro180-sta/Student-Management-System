
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function AddStudent() {

  const navigate = useNavigate();

  const initialData = {
   
    name: "",
    fathername: "",
    email: "",
    phone: "",
    course: "",
     enrollmentDate: new Date().toISOString().split("T")[0],
    batch: "",
    status: "Active"
  };

  const [Students, setStudents] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "phone") {
      setStudents({
        ...Students,
        phone: value.replace(/\D/g, "").slice(0, 11)
      });
      return;
    }

    setStudents({
      ...Students,
      [name]: value
    });
  }

  async function addstudent(e) {
    e.preventDefault();
    setError("");

    const emptyField = Object.values(Students).some(
      (value) => String(value).trim() === ""
    );

    if (emptyField) {
      setError("Please complete all fields before submitting.");
      return;
    }

    if (Students.phone.length !== 11) {
      setError("Phone number must contain exactly 11 digits.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
  `${API_URL}/api/students`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(Students)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add student.");
      }

      setStudents(initialData);
      navigate("/students");

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  function cancelForm() {
    setStudents(initialData);
    setError("");
    navigate("/students");
  }

  const inputStyle =
    "w-full min-w-0 rounded-lg border border-[#dedbc9] bg-[#fffefa] px-4 py-3 text-sm text-[#454a35] outline-none transition focus:border-[#78804d] focus:ring-2 focus:ring-[#78804d]/20 placeholder:text-[#aaa995]";

  const labelStyle =
    "mb-2 block text-sm font-medium text-[#50553d]";

  return (
    <div className="min-h-full w-full bg-[#f6f4eb] px-3 py-6 sm:px-6 sm:py-8 lg:px-8">

      <div className="mx-auto w-full max-w-5xl">

        <div className="mb-7 sm:mb-9">
          <p className="text-sm font-semibold tracking-widest uppercase text-[#858b5c]">
            SkillHUB
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#414632] sm:text-3xl">
            Student Registration
          </h1>

          <p className="mt-2 text-sm text-[#858675] sm:text-base">
            Enter the student information to create a new record.
          </p>
        </div>

        <form
          onSubmit={addstudent}
          className="overflow-hidden rounded-2xl border border-[#e5e1d2] bg-[#fffefa] shadow-sm"
        >

          <div className="border-b border-[#eae7db] px-5 py-5 sm:px-8">
            <h2 className="text-lg font-semibold text-[#414632]">
              Student Information
            </h2>

            <p className="mt-1 text-sm text-[#92917f]">
              Please fill in all the required details.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-5 px-5 py-6 sm:grid-cols-2 sm:px-8 sm:py-8">

            

            <div>
              <label className={labelStyle}>Student Name</label>
              <input
                type="text"
                name="name"
                value={Students.name}
                onChange={handleChange}
                required
                className={inputStyle}
                placeholder="Enter student name"
              />
            </div>

            <div>
              <label className={labelStyle}>Father Name</label>
              <input
                type="text"
                name="fathername"
                value={Students.fathername}
                onChange={handleChange}
                required
                className={inputStyle}
                placeholder="Enter father name"
              />
            </div>

            <div>
              <label className={labelStyle}>Email Address</label>
              <input
                type="email"
                name="email"
                value={Students.email}
                onChange={handleChange}
                required
                className={inputStyle}
                placeholder="example@email.com"
              />
            </div>

            <div>
              <label className={labelStyle}>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={Students.phone}
                onChange={handleChange}
                inputMode="numeric"
                pattern="[0-9]{11}"
                maxLength={11}
                required
                className={inputStyle}
                placeholder="03XXXXXXXXX"
              />
            </div>

            <div>
              <label className={labelStyle}>Course</label>
              <select
                name="course"
                value={Students.course}
                onChange={handleChange}
                required
                className={inputStyle}
              >
                <option value="">Select Course</option>
                <option value="Web Development">Web Development</option>
                <option value="Python">Python</option>
                <option value="Graphic Designing">Graphic Designing</option>
                <option value="MS Office">MS Office</option>
              </select>
            </div>
<div>
  <label className={labelStyle}>Enrollment Date</label>
  <input
    type="date"
    name="enrollmentDate"
    value={Students.enrollmentDate}
    onChange={handleChange}
    required
    className={inputStyle}
  />
</div>
            <div>
              <label className={labelStyle}>Batch</label>
              <select
                name="batch"
                value={Students.batch}
                onChange={handleChange}
                required
                className={inputStyle}
              >
                <option value="">Select Batch</option>
                <option value="Morning">Morning</option>
                <option value="Evening">Evening</option>
                <option value="Weekend">Weekend</option>
              </select>
            </div>

            <div>
              <label className={labelStyle}>Status</label>
              <select
                name="status"
                value={Students.status}
                onChange={handleChange}
                required
                className={inputStyle}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

          </div>

          {error && (
            <div className="mx-5 mb-5 rounded-lg border border-[#d9b9a7] bg-[#f8eee8] px-4 py-3 text-sm text-[#985d48] sm:mx-8">
              {error}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-[#eae7db] bg-[#faf9f3] px-5 py-5 sm:flex-row sm:justify-end sm:px-8">

            <button
              type="button"
              onClick={cancelForm}
              disabled={loading}
              className="w-full rounded-lg border border-[#c9c8b4] px-6 py-3 text-sm font-medium text-[#62664c] transition hover:bg-[#eeede3] disabled:opacity-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#737b4b] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#60683d] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {loading ? "Saving..." : "Save Student"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddStudent;
