import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UtensilsCrossed,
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
import "../styles/Login.css";
import loginFood from "../assets/images/signupfood.png";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email: formData.email,
        password: formData.password
      }
    );


    setMessage(response.data.message);

    localStorage.setItem(
      "token",
      response.data.token
    );
    localStorage.setItem(
    "user",
     JSON.stringify(response.data.user)
     );

     setTimeout(() => {
  navigate("/");
}, 1000);
    console.log(response.data);

  } catch (error) {

    console.log(error);

    setMessage(
      error.response?.data?.message ||
      "Login failed"
    );

  }
};

  return (
    <div className="rh-auth-login-page">
      <div className="rh-auth-login-card">
        {/* LEFT PANEL */}
        <div
          className="rh-auth-login-left"
          style={{ backgroundImage: `url(${loginFood})` }}
        >
          <div className="rh-auth-login-left-overlay">
            <div className="rh-auth-brand">
              <UtensilsCrossed size={22} className="rh-auth-brand-icon" />
              <span className="rh-auth-brand-text">
                Recipe <span className="rh-auth-brand-accent">Hub</span>
              </span>
            </div>

            <div className="rh-auth-left-content">
              <h1 className="rh-auth-left-heading">
                Welcome
                <br />
                Back,
                <br />
                Chef.
              </h1>

              <div className="rh-auth-left-divider" />

              <p className="rh-auth-left-description">
                Log in to pick up where you left off, your saved recipes,
                meal plans and shopping lists are all waiting for you.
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
        <div className="rh-auth-login-right">
          <div className="rh-auth-brand rh-auth-brand-dark">
            <UtensilsCrossed size={22} className="rh-auth-brand-icon-dark" />
            <span className="rh-auth-brand-text-dark">
              Recipe <span className="rh-auth-brand-accent">Hub</span>
            </span>
          </div>

          <h2 className="rh-auth-login-title">Welcome Back</h2>
          <p className="rh-auth-login-subtitle">
            Log in to continue discovering great recipes.
          </p>
          {message && (
  <p className="rh-auth-message">
    {message}
  </p>
)}
          <form className="rh-auth-login-form" onSubmit={handleSubmit}>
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

            <div className="rh-auth-options-row">
              <label className="rh-auth-remember-row">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <a href="/forgot-password" className="rh-auth-forgot-link">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="rh-auth-login-btn">
              Login
            </button>

            <p className="rh-auth-signup-row">
              Don&apos;t have an account? <a href="/signup">Sign Up</a>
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
