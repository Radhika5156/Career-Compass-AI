import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/theme.css";
import { saveProfile } from "../services/userService";
import { AuthContext } from "../context/AuthContext";


const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    education: "",
    favoriteSubjects: "",
    interests: "",
    skills: "",
    careerGoal: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const initialData = {
      name: user.name || "",
      email: user.email || "",
      education: user.education || "",
      favoriteSubjects: user.favoriteSubjects || "",
      interests: user.interests || "",
      skills: user.skills || "",
      careerGoal: user.careerGoal || ""
    };

    setFormData(initialData);
    setIsEditing(!user.isProfileCompleted);
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const updated = await saveProfile(formData, user.token);
      updateUser(updated);
      setSuccess("Profile saved successfully.");
      setIsEditing(false);
    } catch (err) {
      setError(err?.response?.data?.message || "Profile update failed");
    }
  };

  const displayValue = (value) => {
    if (!value || value.trim() === "") return "Not set";
    return value;
  };

  return (
    <div className="profile-page">
      <div className="hero">
        <h1>Student Profile</h1>
        <span className="hero-badge">
          {isEditing ? "Tell us about yourself" : "Your saved details"}
        </span>
      </div>

      {!isEditing && (
        <div className="profile-card">
          <div className="profile-row">
            <span className="profile-label">Name</span>
            <span className="profile-value">{displayValue(formData.name)}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Email</span>
            <span className="profile-value">{displayValue(formData.email)}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Education</span>
            <span className="profile-value">{displayValue(formData.education)}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Favorite Subjects</span>
            <span className="profile-value">{displayValue(formData.favoriteSubjects)}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Interests / Hobbies</span>
            <span className="profile-value">{displayValue(formData.interests)}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Skills</span>
            <span className="profile-value">{displayValue(formData.skills)}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Career Goal</span>
            <span className="profile-value">{displayValue(formData.careerGoal)}</span>
          </div>

          {success && <p className="profile-success">{success}</p>}

          <div className="profile-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setIsEditing(true)}
            >
              Update Profile
            </button>
          </div>
        </div>
      )}

      {isEditing && (
        <form className="profile-form" onSubmit={handleSubmit}>
          {/* Name */}
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          {/* Email */}
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            readOnly
            required
          />

          {/* Education */}
          <label>Education Level</label>
          <select
            name="education"
            value={formData.education}
            onChange={handleChange}
            required
          >
            <option value="">Select your education</option>
            <option value="High School">High School</option>
            <option value="Diploma">Diploma</option>
            <option value="Bachelors">Bachelors</option>
            <option value="Masters">Masters</option>
            <option value="Other">Other</option>
          </select>

          {/* Favorite Subjects */}
          <label>Favorite Subjects</label>
          <input
            type="text"
            name="favoriteSubjects"
            placeholder="E.g., Math, Physics, Arts"
            value={formData.favoriteSubjects}
            onChange={handleChange}
          />

          {/* Interests */}
          <label>Interests / Hobbies</label>
          <textarea
            name="interests"
            placeholder="Your interests or hobbies"
            value={formData.interests}
            onChange={handleChange}
          ></textarea>

          {/* Skills */}
          <label>Skills</label>
          <input
            type="text"
            name="skills"
            placeholder="E.g., Python, Public Speaking"
            value={formData.skills}
            onChange={handleChange}
          />

          {/* Career Goal */}
          <label>Career Goal</label>
          <input
            type="text"
            name="careerGoal"
            placeholder="What is your dream career?"
            value={formData.careerGoal}
            onChange={handleChange}
          />

          {error && <p className="auth-error">{error}</p>}

          <div className="profile-actions">
            <button type="submit" className="primary-btn">Save Profile</button>
            {user?.isProfileCompleted && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
};

export default Profile;
