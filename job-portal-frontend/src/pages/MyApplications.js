import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Jobs.css";
function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await API.get(
        `/applications/user/${user.userId}`
      );
      setApplications(res.data.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load applications");
    }
  };

  return (
    <div className="jobs-page">
       <button
    className="back-btn"
    onClick={() => navigate(-1)}>← Back</button>
      <div className="jobs-header">
        <h2>My Applications</h2>
        <p>Track all jobs you have applied for</p>
      </div>
      <input
          type="text"
          className="search-bar"
          placeholder="Search by Job Title or Company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

      {applications.length === 0 ? (
        <div className="empty-state">
        <h3>No applications yet</h3>
        <p>You haven't applied to any jobs yet.</p>
        </div>
      ) : (
        <div className="jobs-container">
          {applications
          .filter((app) => {
            const text = searchTerm.toLowerCase();

            return (
              app.job.jobTitle.toLowerCase().includes(text) ||
              app.job.companyName.toLowerCase().includes(text)
            );
          })
          .map((app) => (
            <div
              key={app.applicationId}
              className="job-card"
            >
              <h3>{app.job.jobTitle}</h3>

              <div className="job-meta">
                <span>{app.job.companyName}</span>
                <span>
                  Applied on{" "}
                  {new Date(
                    app.appliedAt
                  ).toLocaleDateString()}
                </span>
              </div>

              <button
                className={
                  app.status === "PENDING" || app.status === "APPLIED"
                    ? "pending-btn"
                    : app.status === "ACCEPTED"
                    ? "accepted-btn"
                    : "rejected-btn"
                }
              >
                {app.status}
              </button>
              <button className = "view_btn"
                onClick={() => navigate(`/job/${app.job.jobId}`)}
              >
                View Job
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyApplications;