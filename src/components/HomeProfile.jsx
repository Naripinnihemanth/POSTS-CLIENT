import React, { useEffect, useState } from "react";
import api from "../api";
import { ACCESS_TOKEN } from "../Constents";
import { jwtDecode } from "jwt-decode";
import { Link, useNavigate } from "react-router-dom";
import "../CSS/HomeProfile.css";
import { RiLogoutCircleRLine } from "react-icons/ri";
function HomeProfile() {
  const [user, setUser] = useState({});
  const navigate = useNavigate();
  useEffect(() => {
    getUser();
  }, []);

  async function getUser() {
    const tok = localStorage.getItem(ACCESS_TOKEN);

    try {
      const decode = await jwtDecode(tok);
      const res = await api.get(`/api/user/${decode.user_id}/`);
      setUser(res.data);
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <div className="profile-component">
      <img
        src="https://placehold.co/400"
        alt="error"
        className="profile-img"
        width={"100px"}
        height={"100px"}
      />
      <div className="profile-text">
        <h3>{user.first_name}</h3>
        <p>@{user.username}</p>
      </div>
      <Link to={"/profile"} className="view-profile">
        View Profile
      </Link>
      <Link to={"/logout"} className="profile-out">
        <RiLogoutCircleRLine />
      </Link>
    </div>
  );
}

export default HomeProfile;
