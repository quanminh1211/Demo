import { useState, useEffect } from "react";

function StudentForm({ onSubmit, initialData }) {
  const [form, setForm] = useState({ name: "", age: "", major: "" });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.age || !form.major) return alert("Nhập đầy đủ thông tin!");
    onSubmit(form);
    if (!initialData) setForm({ name: "", age: "", major: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Tên"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Tuổi"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />
      <input
        type="text"
        placeholder="Ngành"
        value={form.major}
        onChange={(e) => setForm({ ...form, major: e.target.value })}
      />
      <button type="submit">{initialData ? "Cập nhật" : "Thêm"}</button>
    </form>
  );
}

export default StudentForm;
