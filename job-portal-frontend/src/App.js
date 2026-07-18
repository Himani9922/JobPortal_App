import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CandidateProfile from "./pages/CandidateProfile";
import RecruiterProfile from "./pages/RecruiterProfile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateJob from "./pages/CreateJob";
import Jobs from "./pages/Jobs";
import MyApplications from "./pages/MyApplications";
import MyJobs from "./pages/MyJobs";
import JobApplications from "./pages/JobApplications";
import EditJob from "./pages/EditJob";
import JobDetails from "./pages/JobDetails";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/" />}
        />

        <Route
          path="/create-job"
          element={user ? <CreateJob /> : <Navigate to="/" />}
        />

        <Route
          path="/jobs"
          element={user ? <Jobs /> : <Navigate to="/" />}
        />

        <Route
          path="/my-applications"
          element={user ? <MyApplications /> : <Navigate to="/" />}
        />

        <Route
          path="/my-jobs"
          element={user ? <MyJobs /> : <Navigate to="/" />}
        />

        <Route
          path="/job-applications/:jobId"
          element={user ? <JobApplications /> : <Navigate to="/" />}
        />

        <Route
        path="/edit-job/:jobId"
        element={user ? <EditJob /> : <Navigate to="/" />}
        />
        
        <Route
        path="/candidateprofile"
        element={user ? <CandidateProfile /> : <Navigate to="/" />}
      />

      <Route
        path="/recruiterprofile"
        element={user ? <RecruiterProfile /> : <Navigate to="/" />}
      />

      <Route
        path="/job/:id" element={<JobDetails />} 
      />

    </Routes>
    </BrowserRouter>
  );
}

export default App;