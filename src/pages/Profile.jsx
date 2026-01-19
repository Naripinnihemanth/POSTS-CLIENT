import React, { useEffect } from "react";
import api from "../api";
import { ACCESS_TOKEN } from "../Constents";
import { jwtDecode } from "jwt-decode";
function Profile() {
  useEffect(() => {
    getUser();
  }, []);

  async function getUser() {
    const tok = localStorage.getItem(ACCESS_TOKEN);

    try {
      const decode = await jwtDecode(tok);
      const res = await api.get(`/api/user/${decode.user_id}/`);
      console.log(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  return <div> Profile</div>;
}

export default Profile;
