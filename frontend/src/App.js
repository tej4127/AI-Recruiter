import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Jobs from "./pages/Jobs";
import ApplyJob from "./pages/ApplyJob";

import HRJobs from "./pages/HRJobs";
import JobCandidates from "./pages/JobCandidates";
import Analytics from "./pages/Analytics";

const Protected = ({ children, role }) => {
  const userRole = localStorage.getItem("role");

  if (!userRole) return <Login />;
  if (role && userRole !== role) return <Login />;

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* CANDIDATE */}
        <Route path="/" element={
          <Protected>
            <Jobs />
          </Protected>
        } />

        <Route path="/apply/:jobId" element={
          <Protected>
            <ApplyJob />
          </Protected>
        } />

        {/* HR */}
        <Route path="/hr" element={
          <Protected role="HR">
            <HRJobs />
          </Protected>
        } />

        <Route path="/hr/job/:jobId" element={
          <Protected role="HR">
            <JobCandidates />
          </Protected>
        } />

        <Route path="/analytics/:jobId" element={
          <Protected role="HR">
            <Analytics />
          </Protected>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;