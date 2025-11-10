import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import StudentForm from "./StudentForm";

function App() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);

  const API_BASE = "http://localhost:4000";

  const fetchStudents = async () => {
    const res = await axios.get(`${API_BASE}/api/students`);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async (data) => {
    await axios.post(`${API_BASE}/api/students`, data);
    fetchStudents();
  };

  const updateStudent = async (id, data) => {
    await axios.put(`${API_BASE}/api/students/${id}`, data);
    setEditing(null);
    fetchStudents();
  };

  const deleteStudent = async (id) => {
    if (confirm("Bạn có chắc muốn xóa?")) {
      await axios.delete(`${API_BASE}/api/students/${id}`);
      fetchStudents();
    }
  };

  return (
    <div className="container">
      <h1>🎓 Quản lý sinh viên</h1>

      <StudentForm
        onSubmit={editing ? (data) => updateStudent(editing.id, data) : addStudent}
        initialData={editing}
      />

      <table className="table">
        <thead>
          <tr>
            <th>Tên</th>
            <th>Tuổi</th>
            <th>Ngành</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.major}</td>
              <td>
                <button className="btn btn-edit" onClick={() => setEditing(s)}>
                  ✏️
                </button>
                <button className="btn btn-delete" onClick={() => deleteStudent(s.id)}>
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
