import React, { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import api from "../api";
import { REFRESH_TOKEN, ACCESS_TOKEN } from "../Constents";
import { jwtDecode } from "jwt-decode";
import "../CSS/Login.css";
function ComponentProtect({ children }) {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    validate().catch((err) => {
      console.log(err);
    });
  }, []);

  async function refreshToken() {
    const refreshTok = localStorage.getItem(REFRESH_TOKEN);

    try {
      const res = await api.post("/api/refresh/", {
        refresh: refreshTok,
      });
      if (res.status === 200) {
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        setStatus(true);
      } else {
        setStatus(false);
      }
    } catch (error) {
      console.log(error);
      setStatus(false);
    }
  }

  async function validate() {
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (!token) {
      setStatus(false);
      return;
    }

    const decode = jwtDecode(token);
    const exp = decode.exp;
    const now = Date.now() / 1000;

    if (exp < Math.floor(now)) {
      await refreshToken();
    } else {
      setStatus(true);
    }
  }

  if (status === null) {
    return <h1>Loadong...</h1>;
  }
  return (
    <>
      {status ? (
        children
      ) : (
        <div className="login-potect">
          <p>
            Currently You whare not logged-in ! <br /> pleace login.
          </p>
          <Link to={"/login"} className="comp-login">
            <button className="comp-login">Login</button>
          </Link>
        </div>
      )}
    </>
  );
}

export default ComponentProtect;
