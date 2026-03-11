import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import studentsData from "./data/students.json";
import { exportToExcel } from "./utils/exportExcel";
import "./App.css";

function App() {
  const [students, setStudents] = useState(studentsData);

  const handleAddStudent = (newStudent) => {
    const studentWithId = {
      ...newStudent,
      id: Math.max(...students.map((s) => s.id), 0) + 1,
    };
    setStudents([...students, studentWithId]);
  };

  const handleEditStudent = (updatedStudent) => {
    setStudents(
      students.map((s) => (s.id === updatedStudent.id ? updatedStudent : s)),
    );
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const handleExportExcel = () => {
    if (students.length === 0) {
      alert("No students to export! Add some students first.");
      return;
    }
    exportToExcel(students);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>📚 Students Management</h1>
        <p>Manage your student database efficiently</p>

        <button className="excel-btn" onClick={handleExportExcel}>
          ⬇ Download Excel Report
        </button>
      </header>

      <div className="content">
        <div className="form-section">
          <StudentForm onAddStudent={handleAddStudent} />
        </div>

        <div className="table-section">
          <StudentTable
            students={students}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
