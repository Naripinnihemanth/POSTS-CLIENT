import React, { useState } from "react";
import "../CSS/Signup.css";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle, FaFacebookSquare, FaGithub, FaLeaf } from "react-icons/fa";
import api from "../api";
function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFisrtname] = useState("");
  const [lastname, setLastname] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  async function handleSubmit(e) {
    setLoading(true);
    e.preventDefault();
    try {
      const res = await api.post("/api/register/", {
        username: username,
        password: password,
        first_name: firstname,
        last_name: lastname,
        email: email,
      });
      console.log(res);
      if (res.status === 201) {
        navigate("/login");
      }
    } catch (err) {
      alert(err);
      setLoading(false);
    }

    console.log(username);
    console.log(email);
    console.log(password);
    console.log(firstname);
    console.log(lastname);
  }

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-content"></div>
        <div className="signup-form-container">
          <div className="data-entry">
            <h3>Sign up</h3>
            <form className="signup-form" onSubmit={(e) => handleSubmit(e)}>
              <input
                type="text"
                id="username"
                placeholder="Username"
                name="username"
                required
                onChange={(e) => setUsername(e.target.value)}
                value={username}
              />
              <input
                required
                type="email"
                id="email"
                placeholder="Email"
                name="email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
              <input
                type="password"
                id="password"
                placeholder="Password"
                name="password"
                required
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
              <input
                type="text"
                id="firstname"
                placeholder="First name"
                name="firstname"
                required
                onChange={(e) => setFisrtname(e.target.value)}
                value={firstname}
              />
              <input
                type="text"
                id="lastname"
                placeholder="Last name"
                name="lastname"
                required
                onChange={(e) => setLastname(e.target.value)}
                value={lastname}
              />
              <input
                type="submit"
                className="signup-submit-btn"
                value="Sign up"
              />
            </form>
            <div className="signup-footer">
              <p>Already have account ?</p>
              <Link to={"/login"}>Sign in</Link>
            </div>
          </div>
          <div className="divider">
            <div className="top-line"></div>
            <p>OR</p>
            <div className="bottom-line"></div>
          </div>
          <div className="signup-social-media">
            <FaGoogle />
            <FaFacebookSquare />
            <FaGithub />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
