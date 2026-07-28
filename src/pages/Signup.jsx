import axios from "axios";
import { useState } from "react";
import {
  UtensilsCrossed,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Heart,
  ChefHat,
  Calendar,
  ShoppingBasket,
  ShieldCheck,
  Users,
  Leaf,
} from "lucide-react";
import "../styles/Signup.css";
import signupFood from "../assets/images/signupfood.png";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!agreed) {
  setMessage("Please agree to the Terms & Privacy Policy");
  return;
}

if (formData.password !== formData.confirmPassword) {
  setMessage("Passwords do not match");
  return;
}

  try {

    const response = await axios.post(
      "http://localhost:5000/api/auth/signup",
      {
        name: formData.fullName,
        email: formData.email,
        password: formData.password
      }
    );


    setMessage(response.data.message);

    console.log(response.data);

  } catch (error) {

    console.log(error);
    setMessage(
    error.response?.data?.message ||
    "Signup failed"
    );
    

  }
};

  return (
    <div className="rh-auth-signup-page">
      <div className="rh-auth-signup-card">
        {/* LEFT PANEL */}
        <div
          className="rh-auth-signup-left"
          style={{ backgroundImage: `url(${signupFood})` }}
        >
          <div className="rh-auth-signup-left-overlay">
            <div className="rh-auth-brand">
              <UtensilsCrossed size={22} className="rh-auth-brand-icon" />
              <span className="rh-auth-brand-text">
                Recipe <span className="rh-auth-brand-accent">Hub</span>
              </span>
            </div>

            <div className="rh-auth-left-content">
              <h1 className="rh-auth-left-heading">
                Cook.
                <br />
                Discover.
                <br />
                Share.
              </h1>

              <div className="rh-auth-left-divider" />

              <p className="rh-auth-left-description">
                Create your free account and unlock AI-powered recipes,
                smart meal planning and your own personal cookbook.
              </p>

              <ul className="rh-auth-left-features">
                <li>
                  <Heart size={18} className="rh-auth-feature-icon" />
                  <span>Save Favorite Recipes</span>
                </li>
                <li>
                  <ChefHat size={18} className="rh-auth-feature-icon" />
                  <span>AI Cooking Assistant</span>
                </li>
                <li>
                  <Calendar size={18} className="rh-auth-feature-icon" />
                  <span>Weekly Meal Planner</span>
                </li>
                <li>
                  <ShoppingBasket size={18} className="rh-auth-feature-icon" />
                  <span>Smart Shopping Lists</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="rh-auth-signup-right">
          <div className="rh-auth-brand rh-auth-brand-dark">
            <UtensilsCrossed size={22} className="rh-auth-brand-icon-dark" />
            <span className="rh-auth-brand-text-dark">
              Recipe <span className="rh-auth-brand-accent">Hub</span>
            </span>
          </div>

          <h2 className="rh-auth-signup-title">Create Account</h2>
          <p className="rh-auth-signup-subtitle">Join thousands of food lovers today.</p>
          {message && (
  <p className="rh-auth-message">
    {message}
  </p>
)}
          <form className="rh-auth-signup-form" onSubmit={handleSubmit}>
            <div className="rh-auth-input-group">
              <User size={18} className="rh-auth-input-icon" />
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="rh-auth-input-group">
              <Mail size={18} className="rh-auth-input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="rh-auth-input-group">
              <Lock size={18} className="rh-auth-input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="rh-auth-toggle-password"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="rh-auth-input-group">
              <Lock size={18} className="rh-auth-input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <label className="rh-auth-terms-row">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span>
                I agree to the <a href="/terms">Terms</a> &{" "}
                <a href="/privacy">Privacy Policy</a>
              </span>
            </label>

            <button type="submit" className="rh-auth-create-account-btn">
              Create Account
            </button>

            <p className="rh-auth-login-row">
              Already have an account? <a href="/login">Login</a>
            </p>
          </form>
        </div>
      </div>

      {/* BOTTOM TRUST BADGES */}
      <div className="rh-auth-trust-badges">
        <div className="rh-auth-trust-item">
          <ShieldCheck size={16} />
          <span>100% Secure</span>
        </div>
        <span className="rh-auth-trust-sep">|</span>
        <div className="rh-auth-trust-item">
          <ChefHat size={16} />
          <span>AI-Powered</span>
        </div>
        <span className="rh-auth-trust-sep">|</span>
        <div className="rh-auth-trust-item">
          <Users size={16} />
          <span>10K+ Happy Users</span>
        </div>
        <span className="rh-auth-trust-sep">|</span>
        <div className="rh-auth-trust-item">
          <Leaf size={16} />
          <span>
            Made with <Heart size={14} className="rh-auth-heart-icon" /> for Food
            Lovers
          </span>
        </div>
      </div>
    </div>
  );
}
