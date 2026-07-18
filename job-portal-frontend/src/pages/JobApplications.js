import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "../styles/Jobs.css";

function JobApplications() {
  const { jobId } = useParams();

  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [candidateProfile, setCandidateProfile] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await API.get(`/applications/job/${jobId}`);
      setApplications(res.data.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load applications");
    }
  };

  const updateStatus = async (appId, status) => {
    try {
      await API.put(
        `/applications/update/${appId}?status=${status}`
      );

      alert("Status Updated ✅");
      fetchApplications();
    } catch (err) {
      console.log(err);
      alert("Update Failed ❌");
    }
  };

  const viewProfile = async (userId) => {
    try {
      const res = await API.get(`/auth/profile/${userId}`);

      setCandidateProfile(res.data.data);
      setShowProfile(true);
    } catch (err) {
      console.log(err);
      alert("Failed to load profile");
    }
  };

  return (
    <div className="jobs-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="jobs-header">
        <h2>Applications</h2>
        <p>Manage applicants for this job</p>
      </div>
      <input
          type="text"
          className="search-bar"
          placeholder="Search by candidate name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

      {applications.length === 0 ? (
        <p>No applicants yet</p>
      ) : (
        <div className="jobs-container">
          {applications
                .filter((app) => {
                  const text = searchTerm.toLowerCase();

                  return (
                    app.candidate.userName.toLowerCase().includes(text) ||
                    app.candidate.email.toLowerCase().includes(text)
                  );
                })
                .map((app) => (
            <div
              key={app.applicationId}
              className="job-card"
            >
                <h3>{app.candidate.userName}</h3>

                <div className="job-info">

                  <p>
                    📧 {app.candidate.email}
                  </p>

                  <p>
                    📌 Status:
                    <span className={`status-badge ${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </p>

                </div>
              <div className="action-buttons">
                <button
                  className="apply-btn"
                  onClick={() =>
                    viewProfile(app.candidate.userId)
                  }
                >
                  View Profile
                </button>

                <button
                    className="accepted-btn"
                    disabled={app.status !== "APPLIED"}
                    onClick={() =>
                      updateStatus(app.applicationId, "ACCEPTED")
                    }
                  >
                    {app.status === "ACCEPTED"
                      ? "Accepted ✓"
                      : "Accept"}
                  </button>

                <button
                    className="rejected-btn"
                    disabled={app.status !== "APPLIED"}
                    onClick={() =>
                      updateStatus(app.applicationId, "REJECTED")
                    }
                  >
                    {app.status === "REJECTED"
                      ? "Rejected"
                      : "Reject"}
                  </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showProfile && candidateProfile && (
        <div className="modal-overlay">
          <div className="modal-card">

            <div className="modal-header">
              <h2>Candidate Profile</h2>

              <button
                className="close-btn"
                onClick={() => setShowProfile(false)}
              >
                ✕
              </button>
            </div>

            <hr />
              <div className="candidate-header">

              {candidateProfile.profileImage && (
                <img
                  src={`http://localhost:8080/profiles/${candidateProfile.profileImage}`}
                  alt="Candidate"
                  className="candidate-profile-image"
                />
              )}

              <div>
                <h3>{candidateProfile.userName}</h3>

                <p className="candidate-headline">
                  {candidateProfile.headline || "No headline"}
                </p>

                <p className="candidate-location">
                  📍 {candidateProfile.location || "Not Provided"}
                </p>
              </div>

            </div>
             <p className="candidate-phone">
                📞 {candidateProfile.phone || "Not Provided"}
              </p>
            <div className="profile-section">
              <h4>About</h4>
              <p>{candidateProfile.bio || "Not Provided"}</p>
            </div>

            <div className="profile-section">
              <h4>Skills</h4>
              <p>{candidateProfile.skills || "Not Provided"}</p>
            </div>

            <div className="profile-section">
              <h4>Education</h4>
              <p>{candidateProfile.education || "Not Provided"}</p>
            </div>

            <div className="profile-section">
              <h4>Experience</h4>
              <p>{candidateProfile.experience || "Not Provided"}</p>
            </div>

            <div className="profile-section">
              <h4>Projects</h4>
              <p>{candidateProfile.projects || "Not Provided"}</p>
            </div>

            <div className="profile-section">
              <h4>Publications</h4>
              <p>{candidateProfile.publications || "Not Provided"}</p>
            </div>

            <div className="profile-section">
              <h4>Resume</h4>

              {candidateProfile.resumeUrl ? (
                <a
                  href={`http://localhost:8080/resumes/${candidateProfile.resumeUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  className="view-resume-btn"
                >
                  View Resume
                </a>
              ) : (
                <p>No Resume Uploaded</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobApplications;