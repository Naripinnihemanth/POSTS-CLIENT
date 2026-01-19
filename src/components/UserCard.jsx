import React, { useEffect, useState } from "react";
import api from "../api";
import "../CSS/UserCard.css";
function UserCard({ userId }) {
  const [user, setUser] = useState({});
  async function getUser() {
    try {
      const res = await api.get(`/api/user/${userId}/`);
      setUser(res.data);
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    getUser();
  }, []);

  return (
    <div className="userCard">
      <img
        src="https://placehold.co/400"
        alt=""
        width={"50px"}
        height={"50px"}
        className="user-img"
      />
      <p className="user-name">{user.first_name ? user.first_name : null}</p>
      <p className="user-id">@{user.username ? user.username : null}</p>
    </div>
  );
}

export default UserCard;
