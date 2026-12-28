
import { Routes, Route } from "react-router-dom";
import MainLayout from "./mainlayout";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Activestudents from "./pages/Activestudents";
import Inactivestudents from "./pages/Inactivestudents";
import AddStudent from "./pages/addstudent";
import Studentsdetails from "./pages/Studentsdetails";

function App() {
  return (
    <Routes>

      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="Activestudents" element={<Activestudents />} />
        <Route path="Inactivestudents" element={<Inactivestudents />} />
  <Route path="addstudent" element={<AddStudent />} />
    <Route path="Studentsdetails" element={<Studentsdetails />} />
      </Route>

    </Routes>
  );
}

export default App;
