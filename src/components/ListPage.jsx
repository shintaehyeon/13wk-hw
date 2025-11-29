import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL =
  "https://69182cef21a96359486efe99.mockapi.io/students/students";

function ListPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchStudents = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("데이터 불러오기 실패");
      const data = await res.json();
      setStudents(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

        return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
                <h5 className="mb-1 fw-semibold">Student List</h5>
                <p className="text-muted mb-0" style={{ fontSize: "11px" }}>
                <small> Thank you for all Merry ChristMas</small>
                </p>
            </div>
            <button
                className="btn btn-primary"
                onClick={() => navigate("/create")}
            >
                + Add Student
            </button>
            </div>

            {loading && <p>Loading...</p>}
            {error && <p className="text-danger">{error}</p>}

            <div className="card shadow-sm">
            <div className="card-body p-0">
                <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                    <tr>
                    <th style={{ width: "60px" }}>ID</th>
                    <th>Name</th>
                    <th>Major</th>
                    <th>Email</th>
                    <th style={{ width: "80px" }}>Grade</th>
                    <th style={{ width: "210px" }} className="text-center">
                        Actions
                    </th>
                    </tr>
                </thead>
                <tbody>
                    {students.length === 0 && !loading && (
                    <tr>
                        <td colSpan="6" className="text-center py-4 text-muted">
                        No data
                        </td>
                    </tr>
                    )}
                    {students.map((st) => (
                    <tr key={st.id}>
                        <td>{st.id}</td>
                        <td>{st.name}</td>
                        <td>{st.major}</td>
                        <td>{st.email}</td>
                        <td>{st.grade}</td>
                        <td className="text-center">
                        <button
                            className="btn btn-sm btn-info me-2"
                            onClick={() =>
                            navigate("/detail", { state: { student: st } })
                            }
                        >
                            Detail
                        </button>
                        <button
                            className="btn btn-sm btn-warning me-2"
                            onClick={() =>
                            navigate("/update", { state: { student: st } })
                            }
                        >
                            Update
                        </button>
                        <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(st.id)}
                        >
                            Delete
                        </button>
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
            </div>
        </div>
        );
}

export default ListPage;

