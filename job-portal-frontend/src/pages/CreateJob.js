import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/CreateJobs.css";

function CreateJob() {
  const navigate = useNavigate();

  const [job, setJob] = useState({
    jobTitle: "",
    jobDesc: "",
    companyName: "",
    jobLoc: "",
    salary: ""
  });

  const handleCreateJob = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user || !user.userId) {
        alert("User not found. Please login again.");
        return;
      }

      if (
        !job.jobTitle ||
        !job.jobDesc ||
        !job.companyName ||
        !job.jobLoc ||
        !job.salary
      ) {
        alert("Please fill all fields");
        return;
      }

      await API.post(`/jobs/create/${user.userId}`, job);

      alert("Job Created Successfully 🚀");

      setJob({
        jobTitle: "",
        jobDesc: "",
        companyName: "",
        jobLoc: "",
        salary: ""
      });

      navigate("/dashboard");

    } catch (err) {
      console.log(err);
      alert("Failed to create job ❌");
    }
  };

  return (
    <div className="create-job-page">

      <div className="page-header">
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </div>

      <div className="create-job-card">

        <h2>Create New Job</h2>
        <p>Post a new opportunity for candidates</p>

        <input
          type="text"
          placeholder="Job Title"
          value={job.jobTitle}
          onChange={(e) =>
            setJob({ ...job, jobTitle: e.target.value })
          }
        />

        <textarea
          placeholder="Job Description"
          rows="4"
          value={job.jobDesc}
          onChange={(e) =>
            setJob({ ...job, jobDesc: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Company Name"
          value={job.companyName}
          onChange={(e) =>
            setJob({ ...job, companyName: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Location"
          value={job.jobLoc}
          onChange={(e) =>
            setJob({ ...job, jobLoc: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Salary"
          value={job.salary}
          onChange={(e) =>
            setJob({ ...job, salary: e.target.value })
          }
        />

        <button onClick={handleCreateJob}>
          Post Job
        </button>

      </div>
    </div>
  );
}

export default CreateJob;