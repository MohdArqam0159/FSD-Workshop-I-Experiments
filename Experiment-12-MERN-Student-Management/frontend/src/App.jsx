import { useEffect, useState } from 'react';
const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ rollNo: '', name: '', age: '', branch: '' });
  const [message, setMessage] = useState('');
  async function loadStudents() {
    const res = await fetch(`${API}/api/students`);
    if (!res.ok) throw new Error('Could not load students');
    setStudents(await res.json());
  }
  useEffect(() => { loadStudents().catch(e => setMessage(e.message)); }, []);
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function addStudent(e) {
    e.preventDefault(); setMessage('');
    try {
      const res = await fetch(`${API}/api/students`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, age: Number(form.age) }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Unable to add student');
      setForm({ rollNo: '', name: '', age: '', branch: '' });
      setMessage('Student added'); await loadStudents();
    } catch (e) { setMessage(e.message); }
  }
  async function removeStudent(id) {
    try {
      const res = await fetch(`${API}/api/students/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Unable to delete student');
      setMessage('Student deleted'); await loadStudents();
    } catch (e) { setMessage(e.message); }
  }
  return <main>
    <h1>Student Management System</h1>
    <form onSubmit={addStudent} className="student-form">
      <input name="rollNo" placeholder="Roll No" value={form.rollNo} onChange={change} required />
      <input name="name" placeholder="Name" value={form.name} onChange={change} required />
      <input name="age" type="number" min="1" placeholder="Age" value={form.age} onChange={change} required />
      <input name="branch" placeholder="Branch" value={form.branch} onChange={change} required />
      <button>Add Student</button>
    </form>
    {message && <p role="status">{message}</p>}
    <h2>Students</h2>
    {students.length === 0 ? <p>No students found.</p> : <ul>{students.map(s => <li key={s._id}>
      <span>{s.rollNo} — {s.name} — {s.age} — {s.branch}</span>
      <button className="delete" onClick={() => removeStudent(s._id)}>Delete</button>
    </li>)}</ul>}
  </main>;
}
