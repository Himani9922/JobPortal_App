//recruiter
import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/Jobs.css";

function MyJobs() {
const [jobs, setJobs] = useState([]);
const [loading, setLoading] = useState(true);
const [searchTerm, setSearchTerm] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyJobs();
  }, []);

      const fetchMyJobs = async () => {
        try {
          setLoading(true);

          const res = await API.get(
            `/jobs/recruiter/${user.userId}`
          );

          setJobs(res.data.data);

        } catch (err) {
          console.log(err);
          alert("Failed to load your jobs");
        } finally {
          setLoading(false);
        }
      };
  const deleteJob = async (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/jobs/delete/${jobId}`);
      alert("Job deleted successfully");
      fetchMyJobs();
    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    
    <div className="jobs-page">
       <button
        className="back-btn"
        onClick={() => navigate(-1)}>← Back</button>
      <div className="jobs-header">
        <h2>My Posted Jobs</h2>
        <p>Manage jobs posted by you</p>
      <input
        type="text"
        className="search-bar"
        placeholder="Search by Job Title or Company..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      </div>
      

      {loading ? (
       <p>Loading your jobs...</p>
        ) : jobs.length === 0 ? (
        <div className="empty-state">
        <h3>No jobs posted yet</h3>
        <p>Create your first job posting to get started.</p>
        </div>
      ) : (
        <div className="jobs-container">
          {jobs
            .filter((job) => {
              const text = searchTerm.toLowerCase();

              return (
                job.jobTitle.toLowerCase().includes(text) ||
                job.companyName.toLowerCase().includes(text)
              );
            })
            .map((job) => (
            <div
              key={job.jobId}
              className="job-card"
            >
              <h3>{job.jobTitle}</h3>

              <div className="job-meta">
                <span>{job.companyName}</span>
                <span>📍 {job.jobLoc}</span>
              </div>
            <div className="job-info">
                <p className="job-description">
                  {job.jobDesc?.substring(0, 180)}...
                </p>
              </div>
              <div className="job-info">

                <p>
                  💰 <strong>Salary:</strong> {job.salary}
                </p>

                <p>
                  📅 <strong>Posted:</strong>{" "}
                  {job.createdAt
                    ? new Date(job.createdAt).toLocaleDateString()
                    : "N/A"}
                </p>

              </div>
              <div className="salary-tag">
               {job.salary}
            </div>

              <div className="action-buttons">
                <button
                  className="apply-btn"
                  onClick={() =>
                    navigate(
                      `/job-applications/${job.jobId}`
                    )
                  }
                >
                  View Applicants
                </button>

                <button
                  className="apply-btn"
                  onClick={() =>
                    navigate(`/edit-job/${job.jobId}`)
                  }
                >
                  Edit Job
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteJob(job.jobId)
                  }
                >
                  Delete Job
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyJobs;