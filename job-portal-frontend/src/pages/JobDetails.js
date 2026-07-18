import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Layout.css";
import "../styles/Jobs.css"

function JobDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
    useEffect(() => {
    fetchJob();
  }, []);

    const fetchJob = async () => {
      try {
        const jobRes = await API.get(`/jobs/${id}`);
        setJob(jobRes.data.data);

        if (user && user.role?.toUpperCase() === "USER") {
          const appRes = await API.get(
            `/applications/user/${user.userId}`
          );

          const applied = appRes.data.data.some(
            (app) => app.job.jobId === Number(id)
          );

          setAlreadyApplied(applied);
        }

      } catch (err) {
        console.log(err);
        alert("Failed to load job");
      }
    };

  if (!job) {
    return <h2>Loading...</h2>;
  }

 return (
  <div className="job-details-container">

    <div className="job-details-card">

      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h1>{job.jobTitle}</h1>

      <h3>{job.companyName}</h3>

      <p>
        <b>Location:</b> {job.jobLoc}
      </p>

      <p>
        <b>Salary:</b> {job.salary}
      </p>

      <hr />

      <h3>Job Description</h3>

      <p
        style={{
          whiteSpace: "pre-wrap",
          lineHeight: "1.8",
        }}
      >
        {job.jobDesc}
      </p>

      <br />

      {alreadyApplied ? (
        <button className="applied-btn" disabled>
          Applied ✅
        </button>
      ) : (
        <button
          className="apply-btn"
          onClick={() => navigate(`/apply/${job.jobId}`)}
        >
          Apply Now
        </button>
      )}

    </div>

  </div>
);
}

export default JobDetails;