import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

    const fetchJobs = async () => {
      try {
        setLoading(true);

        const res = await API.get("/jobs");
        setJobs(res.data.data);

      } catch (err) {
        console.log(err);
        alert("Failed to load jobs");
      } finally {
        setLoading(false);
      }
    };
  const handleApply = async (jobId) => {
    try {
      await API.post(
        `/applications/apply/${user.userId}/${jobId}`,
        {
          resume: "Resume uploaded",
        }
      );

      setAppliedJobs([...appliedJobs, jobId]);

      alert("Applied Successfully ✅");
    } catch (err) {
      console.log(err);

      if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        alert("Apply Failed ❌");
      }
    }
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.jobTitle?.toLowerCase().includes(search.toLowerCase()) ||
      job.companyName?.toLowerCase().includes(search.toLowerCase()) ||
      job.jobLoc?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="jobs-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="jobs-header">
        <h2>Available Jobs</h2>
        <p>Find jobs that match your skills</p>
      </div>

      <input
        type="text"
        placeholder="Search jobs..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

          {loading ? (
              <p>Loading jobs...</p>
            ) : filteredJobs.length === 0 ? (
              <p>No jobs found</p>
            ) : (
              <div className="jobs-container">
          {filteredJobs.map((job) => {
            const alreadyApplied =
              appliedJobs.includes(job.jobId);

            return (
              <div
                key={job.jobId}
                className="job-card"
              >
                <h3>{job.jobTitle}</h3>

                <div className="job-meta">
                  <span>{job.companyName}</span>
                  <span>📍 {job.jobLoc}</span>
                </div>

                <p className="job-desc">
                  {job.jobDesc?.substring(0, 120)}...
                </p>

                <div className="salary-tag">
                 {job.salary}
                  </div>
                <div className="job-actions">

                  <button
                    className="details-btn"
                    onClick={() =>
                      navigate(`/job/${job.jobId}`)
                    }
                  >
                    View Details
                  </button>

                  {alreadyApplied ? (
                    <button
                      className="applied-btn"
                      disabled
                    >
                      Applied ✅
                    </button>
                  ) : (
                    <button
                      className="apply-btn"
                      onClick={() =>
                        handleApply(job.jobId)
                      }
                    >
                      Apply Now
                    </button>
                  )}

                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Jobs;