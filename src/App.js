import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListPage from "./components/ListPage";
import DetailPage from "./components/DetailPage";
import CreatePage from "./components/CreatePage";
import UpdatePage from "./components/UpdatePage";

function App() {
  return (
    <BrowserRouter>
      <div className="container my-4">
        {/* 메인 헤더 */}
        <header className="mb-4 text-center">
          <h2 className="fw-bold">13week_Student List </h2>
        <p className="text-muted mb-0">
          <small>OSS Class Number.2 Thank you!</small>
        </p>

        </header>

        {/* 페이지 라우팅 */}
        <Routes>
          <Route path="/" element={<ListPage />} />
          <Route path="/list" element={<ListPage />} />
          <Route path="/detail" element={<DetailPage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/update" element={<UpdatePage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
