import React, { useState } from "react";
import { HiHome } from "react-icons/hi2";
import { FaGoogle, FaFacebookSquare, FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "../CSS/Login.css";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../Constents";
import api from "../api.js";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [worng, setWorng] = useState(false);
  const navigate = useNavigate();
  function signup() {
    navigate("/signup");
  }
  async function login() {
    setLoading(true);
    try {
      const res = await api.post("/api/login/", {
        username: username,
        password: password,
      });
      if (res.status === 200) {
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
        navigate("/");
        setLoading(false);
      }
    } catch (error) {
      setWorng(true);
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="navigations">
        <Link to={"/"}>
          <HiHome />
        </Link>
        <button className="signup" onClick={signup}>
          Sign up
        </button>
      </div>
      <div className="form">
        {worng ? <p className="worng">enter correct data !</p> : null}
        <input
          type="email"
          name="username"
          id="username"
          className="input"
          autoComplete="username"
          required
          placeholder="Username"
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        />
        <input
          type="password"
          name="password"
          id="password"
          className="input password"
          autoComplete="current-password"
          required
          placeholder="Password"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
        {loading ? (
          <button className="submit-btn" disabled id="btn">
            Loading...
          </button>
        ) : (
          <button className="submit-btn" onClick={login} id="btn">
            Submit
          </button>
        )}
        <p className="froget">Forget Password ?</p>
      </div>
      <div className="social-media">
        <FaGoogle />
        <FaFacebookSquare />
        <FaGithub />
      </div>
    </div>
  );
}

export default Login;
