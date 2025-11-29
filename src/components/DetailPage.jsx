import { useLocation, useNavigate } from "react-router-dom";

function DetailPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const student = state?.student;

  if (!student) {
    return (
      <div>
        <p>잘못된 접근입니다.</p>
        <button className="btn btn-secondary" onClick={() => navigate("/list")}>
          목록으로
        </button>
      </div>
    );
  }

  return (
    <div>
      <h4>Student Detail</h4>
      <ul className="list-group mb-3">
        <li className="list-group-item">ID: {student.id}</li>
        <li className="list-group-item">Name: {student.name}</li>
        <li className="list-group-item">Major: {student.major}</li>
        <li className="list-group-item">Email: {student.email}</li>
        <li className="list-group-item">Grade: {student.grade}</li>
      </ul>

      <button className="btn btn-secondary" onClick={() => navigate("/list")}>
        Back to List
      </button>
    </div>
  );
}

export default DetailPage;

