import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/Profile.css";
import { useNavigate } from "react-router-dom";


function RecruiterProfile() {

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    userName: "",
    designation: "",
    companyName: "",
    companyDescription: "",
    location: "",
    phone: "",
  });

  const [companyLogoFile, setCompanyLogoFile] = useState(null);

  useEffect(() => {
    if (user && user.userId) {
      fetchProfile();
    }
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get(
        `/auth/profile/${user.userId}`
      );

      setProfile(res.data.data || {});
    } catch (err) {
      console.log(err);
      alert("Failed to load profile");
    }
  };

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

    const uploadCompanyLogo = async () => {

    if (!companyLogoFile) {
      alert("Please select a logo");
      return;
    }

    try {

      const formData = new FormData();

      formData.append("file", companyLogoFile);

      await API.post(
      `/auth/upload-company-logo/${user.userId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Logo uploaded successfully ✅");

      fetchProfile();

    } catch (err) {

      console.log(err);
      alert("Logo upload failed");

    }
  };

  if (!user) {
    return (
      <div style={{ padding: "20px" }}>
        Session expired. Please login again.
      </div>
    );
  }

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

  return (
    <div className="profile-page">
              <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      <div className="profile-card">
        <div className="profile-image-section">
          <div className="profile-header-info">
            <h2>{profile.userName || "Recruiter Name"}</h2>
            <p className="recruiter-designation">
              {profile.designation || "Recruiter"}
            </p>

            <p className="company-name">
              {profile.companyName || "Company Name"}
            </p>
          </div>

            {profile.companyLogo ? (
            <img
              src={`http://localhost:8080/companylogos/${profile.companyLogo}`}
              alt="Company Logo"
              className="profile-image"
            />
          ) : (
            <div className="profile-image-placeholder">
              Logo
            </div>
          )}
          <div className="profile-image-upload">

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setCompanyLogoFile(e.target.files[0])
              }
            />

            <button
              className="upload-photo-btn"
              onClick={uploadCompanyLogo}
            >
              Upload Logo
            </button>

          {companyLogoFile && (
            <p className="selected-image">
              {companyLogoFile.name}
            </p>
          )}

          </div>

        </div>
        <h3>Personal Information</h3>

        <input
          name="userName"
          value={profile.userName || ""}
          onChange={handleChange}
          placeholder="Full Name"
        />

        <input
          name="designation"
          value={profile.designation || ""}
          onChange={handleChange}
          placeholder="HR Manager / Recruiter / Talent Acquisition"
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

        <h3>Company Information</h3>

        <input
          name="companyName"
          value={profile.companyName || ""}
          onChange={handleChange}
          placeholder="Company Name"
        />

        <textarea
          name="companyDescription"
          value={profile.companyDescription || ""}
          onChange={handleChange}
          placeholder="Tell candidates about your company"
        />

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
            Delete My Account
          </button>

        </div>
        </div>
    </div>
  );
}

export default RecruiterProfile;