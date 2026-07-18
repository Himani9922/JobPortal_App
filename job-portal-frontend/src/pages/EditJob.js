import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "../styles/CreateJobs.css";
import "../styles/EditJob.css";


function EditJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState({
    jobTitle: "",
    jobDesc: "",
    companyName: "",
    jobLoc: "",
    salary: ""
  });

  useEffect(() => {
    fetchJob();
  }, [jobId]);

  const fetchJob = async () => {
    try {
      console.log("Editing Job ID:", jobId);

      const res = await API.get(`/jobs/${jobId}`);
      console.log("Fetched Job:", res.data);

      setJob(res.data.data);
    } catch (err) {
      console.log("Fetch Error:", err);
      alert("Failed to load job ❌");
    }
  };

  const updateJob = async () => {
    try {
      await API.put(`/jobs/update/${jobId}`, job);

      alert("Job updated successfully ✅");
      navigate("/my-jobs");
    } catch (err) {
      console.log("Update Error:", err);
      alert("Update failed ❌");
    }
  };

  return (
    <div className="create-job-page">
      <div className="create-job-card">
        <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>
        <h2>Edit Job</h2>
        
        <p>Update your posted job details</p>

        <input
          type="text"
          placeholder="Job Title"
          value={job.jobTitle}
          onChange={(e) =>
            setJob({ ...job, jobTitle: e.target.value })
          }
        />

        <textarea
          rows="4"
          placeholder="Job Description"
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

        <button onClick={updateJob}>
          Update Job
        </button>
      </div>
    </div>
  );
}

export default EditJob;