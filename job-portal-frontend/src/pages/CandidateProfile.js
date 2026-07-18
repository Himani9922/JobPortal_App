import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Profile.css";

function CandidateProfile() {

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    userName: "",
    headline: "",
    bio: "",
    location: "",
    phone: "",
    skills: "",
    education: "",
    experience: "",
    projects: "",
    publications: "",
    resumeUrl: "",
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [profileImageFile, setProfileImageFile] = useState(null);

  useEffect(() => {
    if (user?.userId) {
      fetchProfile();
    }
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get(`/auth/profile/${user.userId}`);
      setProfile(res.data.data || {});
    } catch (err) {
      console.log(err);
      alert("Failed to load profile");
    }
  };

  const fields = [
    profile.userName,
    profile.headline,
    profile.bio,
    profile.location,
    profile.phone,
    profile.skills,
    profile.education,
    profile.experience,
    profile.projects,
    profile.publications,
    profile.resumeUrl,
  ];

  const completedFields = fields.filter(
    (field) => field && field.toString().trim() !== ""
  ).length;

  const completion =
    Math.round(
      (completedFields / fields.length) * 100
    ) || 0;

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      await API.put(
        `/auth/profile/${user.userId}`,
        profile
      );

      alert("Profile updated successfully ✅");
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  const uploadResume = async () => {

    if (!resumeFile) {
      alert("Please select a resume");
      return;
    }

    try {

      const formData = new FormData();

      formData.append("file", resumeFile);

      await API.post(
        `/auth/upload-resume/${user.userId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Resume uploaded successfully ✅");

      setResumeFile(null);

      fetchProfile();

    } catch (err) {

      console.log(err);
      alert("Resume upload failed");

    }
  };

      const uploadProfileImage = async () => {

      if (!profileImageFile) {
        alert("Please select an image");
        return;
      }

      try {

        const formData = new FormData();

        formData.append("file", profileImageFile);

        await API.post(
          `/auth/upload-profile-image/${user.userId}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        alert("Profile image uploaded successfully ✅");

        fetchProfile();

      } catch (err) {

        console.log(err);
        alert("Image upload failed");

      }
    };

  const handleDelete = async () => {

    const confirmDelete = window.confirm(
      "Are you sure? This action cannot be undone."
    );

    if (!confirmDelete) return;

    try {

      await API.delete(
        `/auth/delete/${user.userId}`
      );

      localStorage.removeItem("user");

      alert("Account deleted successfully");

      navigate("/");

    } catch (err) {

      console.log(err);
      alert("Delete failed");

    }
  };

  if (!user) {
    return (
      <div style={{ padding: "20px" }}>
        Session expired. Please login again.
      </div>
    );
  }

  return (
    <div className="profile-page">

      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>
      <div className="profile-card">
        <div className="profile-header-info">
          <h2>{profile.userName || "Your Name"}</h2>
          <p>
            {profile.headline ||
              "Add your professional headline"}
          </p>
        </div>
         {/* <h3>Profile Picture</h3> */}

          <div className="profile-image-section">

            {profile.profileImage ? (
              <img
                src={`http://localhost:8080/profiles/${profile.profileImage}`}
                alt="Profile"
                className="profile-image"
              />
            ) : (
              <div className="profile-image-placeholder">
                No Photo
              </div>
            )}

            <div className="profile-image-upload">
            <label className="custom-file-upload">
              Choose Photo
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setProfileImageFile(e.target.files[0])
                }
              />
            </label>
              <button 
                className="upload-photo-btn"
                onClick={uploadProfileImage}
              >
                Upload Photo
              </button>
                {profileImageFile && (
                  <p className="selected-image">
                    {profileImageFile.name}
                  </p>
                )}
            </div>
          </div>     
        <h3>Basic Information</h3>

        <input
          name="userName"
          value={profile.userName || ""}
          onChange={handleChange}
          placeholder="Full Name"
        />

        <input
          name="headline"
          value={profile.headline || ""}
          onChange={handleChange}
          placeholder="Java Developer | Spring Boot Developer"
        />

        <input
          name="location"
          value={profile.location || ""}
          onChange={handleChange}
          placeholder="Location"
        />

        <input
          name="phone"
          value={profile.phone || ""}
          onChange={handleChange}
          placeholder="Phone Number"
        />

        <h3>About Me</h3>

        <textarea
          name="bio"
          value={profile.bio || ""}
          onChange={handleChange}
          placeholder="Professional Summary"
        />

        <h3>Skills</h3>

        <textarea
          name="skills"
          value={profile.skills || ""}
          onChange={handleChange}
          placeholder="Java, Spring Boot, React, SQL"
        />

        <h3>Education</h3>

        <textarea
          name="education"
          value={profile.education || ""}
          onChange={handleChange}
        />

        <h3>Experience</h3>

        <textarea
          name="experience"
          value={profile.experience || ""}
          onChange={handleChange}
        />

        <h3>Projects</h3>

        <textarea
          name="projects"
          value={profile.projects || ""}
          onChange={handleChange}
        />

        <h3>Publications / Certifications</h3>

        <textarea
          name="publications"
          value={profile.publications || ""}
          onChange={handleChange}
        />

          <h3>Resume</h3>

          <div className="resume-upload-row">

            <input
              type="file"
              accept=".pdf"
              onChange={(e) =>
                setResumeFile(e.target.files[0])
              }
            />

            <button
              className="resume-btn"
              onClick={uploadResume}
              disabled={!resumeFile}
            >
              Upload
            </button>

          </div>

          {resumeFile && (
            <p className="selected-file">
              {resumeFile.name}
            </p>
          )}

          {profile.resumeUrl && (
          <div className="uploaded-resume">
            ✅ Resume Uploaded

                <a
                  href={`http://localhost:8080/resumes/${profile.resumeUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  className="view-resume-btn"
                >
                  View Resume
                </a>
              </div>
            )}      
                  
      
        <div className="profile-buttons">
          <button
            className="save-btn"
            onClick={handleSave}
          >
            Save Profile
          </button>

          <button
            className="delete-profile-btn"
            onClick={handleDelete}
          >
            Delete Account
          </button>

        </div>

      </div>

    </div>
  );
}

export default CandidateProfile;