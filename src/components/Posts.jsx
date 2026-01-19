import React, { useEffect, useState } from "react";
import "../CSS/Posts.css";
import api from "../api";
import UserCard from "./UserCard";
import "../CSS/Posts.css";
function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  async function getPosts() {
    setLoading(true);
    try {
      const res = await api.get("/posts/list/");
      console.log(res.data);
      setPosts(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  }

  useEffect(() => {
    getPosts();
  }, []);
  return (
    <div className="post-container">
      {posts.map((item) => (
        <div key={item.id} className="post-card">
          <UserCard userId={item.user}></UserCard>
          <p className="post-title">{item.post_title}</p>
          <img src={item.post_image} alt="error" className="post-img"/>
        </div>
      ))}
    </div>
  );
}

export default Posts;
