import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    task: "",
    hours: "",
    date: ""
  });

  const [reports, setReports] = useState([]);
  const [filterDate, setFilterDate] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.post("http://localhost:5000/addReport", form);
    alert("Report Added");
    fetchReports();
  };

  const fetchReports = async () => {
    const res = await axios.get("http://localhost:5000/reports");
    setReports(res.data);
  };

  const filterReports = async () => {
    const res = await axios.get(
      `http://localhost:5000/reports/${filterDate}`
    );
    setReports(res.data);
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Daily Work Report</h1>

      <div style={styles.card}>
        <h2>Add Report</h2>

        <input style={styles.input} name="name" placeholder="Name" onChange={handleChange} />
        <input style={styles.input} name="task" placeholder="Task" onChange={handleChange} />
        <input style={styles.input} name="hours" placeholder="Hours" onChange={handleChange} />
        <input style={styles.input} type="date" name="date" onChange={handleChange} />

        <button style={styles.button} onClick={handleSubmit}>Submit</button>
      </div>

      <div style={styles.card}>
        <h2>Filter Reports</h2>
        <input style={styles.input} type="date" onChange={(e)=>setFilterDate(e.target.value)} />
        <button style={styles.filterBtn} onClick={filterReports}>Filter</button>
      </div>

      <div style={styles.card}>
        <h2>All Reports</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Task</th>
              <th>Hours</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r, i) => (
              <tr key={i} style={i % 2 === 0 ? styles.rowEven : styles.rowOdd}>
                <td>{r.name}</td>
                <td>{r.task}</td>
                <td>{r.hours}</td>
                <td>{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    minHeight: "100vh",
    padding: "30px",
    color: "#333"
  },
  title: {
    textAlign: "center",
    color: "white",
    marginBottom: "30px"
  },
  card: {
    background: "white",
    padding: "20px",
    margin: "20px auto",
    borderRadius: "12px",
    width: "80%",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
  },
  input: {
    display: "block",
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  filterBtn: {
    width: "100%",
    padding: "10px",
    background: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px"
  },
  rowEven: {
    background: "#f9f9f9"
  },
  rowOdd: {
    background: "#e9e9ff"
  }
};

export default App;