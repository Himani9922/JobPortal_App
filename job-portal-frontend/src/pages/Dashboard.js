import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/Layout.css";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    jobs: 0,
    applications: 0,
    accepted: 0,
    pending: 0,
    rejected: 0,
  });

  const [profile, setProfile] = useState(null);
  const [completion, setCompletion] = useState(0);
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }

    fetchStats();
  }, []);

  const fetchStats = async () => {

    // USER STATS
    if (user.role?.toUpperCase() === "USER") {
      try {

        const res = await API.get(
          `/applications/user/${user.userId}`
        );

        const applications = res.data.data || [];
        
        setRecentApplications(applications.slice(0, 3));

        setStats({
          jobs:0,
          applications:applications.length,
          accepted: applications.filter(a=>a.status==="ACCEPTED").length,
          pending: applications.filter(
              a=>a.status==="APPLIED" || a.status==="PENDING"
          ).length,
          rejected: applications.filter(a=>a.status==="REJECTED").length
      });

      } catch (err) {

          setStats({
            jobs: 0,
            applications: 0,
            accepted: 0,
            pending: 0,
            rejected: 0,
          });

          setRecentApplications([]);
        }
    }

    // RECRUITER STATS
    if (user.role?.toUpperCase() === "RECRUITER") {
      try {
        const res = await API.get(`/jobs/recruiter/${user.userId}`);

        const jobs = res.data.data || [];
        setRecentJobs(jobs);

        let totalApplications = 0;
        let accepted = 0;
        let rejected = 0;
        let pending = 0;

        for (const job of jobs) {

          const appRes = await API.get(
            `/applications/job/${job.jobId}`
          );

          const applications = appRes.data.data || [];

          totalApplications += applications.length;

          accepted += applications.filter(
            app => app.status === "ACCEPTED"
          ).length;

          rejected += applications.filter(
            app => app.status === "REJECTED"
          ).length;

          pending += applications.filter(
            app =>
              app.status === "APPLIED" ||
              app.status === "PENDING"
          ).length;
        }

      setStats({
        jobs: jobs.length,
        applications: totalApplications,
        accepted,
        rejected,
        pending
      });

      } catch (err) {
        console.log(err);
      }
    }
    // PROFILE
    try {

      const profileRes = await API.get(
        `/auth/profile/${user.userId}`
      );

      const profileData = profileRes.data.data || {};

      setProfile(profileData);

      let fields = [];

      if (user.role?.toUpperCase() === "RECRUITER") {

        fields = [
          profileData.userName,
          profileData.designation,
          profileData.companyName,
          profileData.companyDescription,
          profileData.location,
          profileData.phone,
        ];

      } else {

        fields = [
          profileData.userName,
          profileData.headline,
          profileData.bio,
          profileData.location,
          profileData.phone,
          profileData.skills,
          profileData.education,
          profileData.experience,
          profileData.projects,
          profileData.publications,
        ];

      }

      const completedFields = fields.filter(
        (field) =>
          field &&
          field.toString().trim() !== ""
      ).length;

      setCompletion(
        Math.round(
          (completedFields / fields.length) * 100
        )
      );

    } catch (err) {
      console.log(err);
    }
  };

  if (!user) return null;

  return (
    <>
      <div className="navbar">
        <div className="logo">
          <span>JOB</span>Adda
        </div>

        <div className="nav-right">
          <button
            onClick={() => {
              localStorage.removeItem("user");
              navigate("/");
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-row">
        {user.role?.toUpperCase() === "USER" ? (
          <>
            <div className="stat-card">
            <h3>{recentApplications.length}</h3>
            <p>Recent Applications</p>
            </div>

            <div className="stat-card">
              <h3>{stats.applications}</h3>
              <p>Applications</p>
            </div>

            <div className="stat-card">
              <h3>{stats.accepted}</h3>
              <p>Accepted</p>
            </div>

            <div className="stat-card">
              <h3>{stats.pending}</h3>
              <p>Pending</p>
            </div>

            <div className="stat-card">
              <h3>{stats.rejected}</h3>
              <p>Rejected</p>
            </div>
          </>
           ) : (
            <>
              <div className="stat-card">
                <h3>{stats.jobs}</h3>
                <p>Jobs Posted</p>
              </div>

              <div className="stat-card">
                <h3>{stats.applications}</h3>
                <p>Total Applications</p>
              </div>

              <div className="stat-card">
                <h3>{stats.accepted}</h3>
                <p>Accepted</p>
              </div>

              <div className="stat-card">
                <h3>{stats.pending}</h3>
                <p>Pending</p>
              </div>

              <div className="stat-card">
                <h3>{stats.rejected}</h3>
                <p>Rejected</p>
              </div>
            </>
          )}
      </div>

      <div className="page-container">

        {/* WELCOME CARD */}
        <div className="card welcome-card">

          <h2>
            {completion === 0
              ? `Welcome ${user.userName} 👋`
              : `Welcome Back ${user.userName} 👋`}
          </h2>

          <p className="welcome-subtitle">

            {completion === 0
              ? "Complete your profile to get started."

              : user.role?.toUpperCase() === "RECRUITER"

              ? profile?.designation ||
                "Manage jobs and candidates efficiently."

              : profile?.headline ||
                "Keep your profile updated."}

          </p>

          <p>
            <b>Email:</b> {user.email}
          </p>

          <p>
            <b>Location:</b>{" "}
            {profile?.location || "Not Added"}
          </p>

          {user.role?.toUpperCase() === "USER" ? (

            <p>
              <b>Skills:</b>{" "}
              {profile?.skills || "Not Added"}
            </p>

          ) : (

            <p>
              <b>Company:</b>{" "}
              {profile?.companyName || "Not Added"}
            </p>

          )}

          <div className="completion-box">

            <p>
              Profile Completion: {completion}%
            </p>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width: `${completion}%`,
                }}
              />

            </div>

          </div>

        </div>

        {/* QUICK ACTIONS */}
        <div className="card">

          <h2>Quick Actions</h2>

          {user.role?.toUpperCase() === "RECRUITER" && (

            <div className="dashboard-buttons">

              <button
                className="primary-btn"
                onClick={() =>
                  navigate("/create-job")
                }
              >
                Create Job
              </button>

              <button
                className="primary-btn"
                onClick={() =>
                  navigate("/my-jobs")
                }
              >
                My Posted Jobs
              </button>

              <button
                className="primary-btn"
                onClick={() =>
                  navigate("/recruiterprofile")
                }
              >
                My Profile
              </button>

            </div>

          )}

          {user.role?.toUpperCase() === "USER" && (

            <div className="dashboard-buttons">

              <button
                className="primary-btn"
                onClick={() =>
                  navigate("/jobs")
                }
              >
                Browse Jobs
              </button>

              <button
                className="primary-btn"
                onClick={() =>
                  navigate("/my-applications")
                }
              >
                My Applications
              </button>

              <button
                className="primary-btn"
                onClick={() =>
                  navigate("/candidateprofile")
                }
              >
                My Profile
              </button>

            </div>

          )}

        </div>

      </div>
      {user.role?.toUpperCase() === "RECRUITER" && (

        <div className="card recent-jobs">

          <h2>Recent Job Activity</h2>

          {recentJobs.length === 0 ? (

            <p>No jobs posted yet.</p>

          ) : (

            recentJobs.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5).map((job) => (

              <div
                  key={job.jobId}
                  className="recent-job-item"
                  onClick={() => navigate(`/job-applications/${job.jobId}`)}
                  style={{ cursor: "pointer" }}
              >

                <div className="recent-job-title">
                  {job.jobTitle}
                </div>

                <div className="recent-job-meta">

                  📍 {job.jobLoc}

                  <br />

                  💰 {job.salary}

                </div>

              </div>

            ))

          )}

        </div>

      )}
            {user.role?.toUpperCase() === "USER" && (
        <div className="recent-card">

          <h2>Recent Applications</h2>

          {recentApplications.length === 0 ? (
            <p>No applications yet.</p>
          ) : (

            recentApplications
            .sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt))
            .slice(0, 3)
            .map((app) => (

              <div
                  key={app.applicationId}
                  className="recent-item"
                  onClick={() => navigate(`/job/${app.job.jobId}`)}
                  style={{ cursor: "pointer" }}
              >
                <div>
                <h4>{app.job.jobTitle}</h4>
                <p>{app.job.companyName}</p>
                <small>
                  Applied:
                  {" "}
                  {new Date(app.appliedAt).toLocaleDateString()}
                </small>
              </div>
                <span className={`status ${app.status.toLowerCase()}`}>
                  {app.status}
                </span>

              </div>

            ))

          )}

        </div>
      )}
    </>
    
  );
}

export default Dashboard;