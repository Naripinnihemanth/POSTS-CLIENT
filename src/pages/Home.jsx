import React from "react";
import { Link, Navigate } from "react-router-dom";
import Nav from "../components/Nav";
import ComponentProtect from "../components/componentProtect";
import HomeProfile from "../components/HomeProfile";
import "../CSS/Home.css";
import Posts from "../components/Posts";
function Home() {
  return (
    <div className="home">
      <div className="nav">
        <Nav></Nav>
      </div>
      <div className="profile">
        <ComponentProtect>
          <HomeProfile></HomeProfile>
        </ComponentProtect>
      </div>
      <div className="suggestions"></div>
      <div className="posts">
        <Posts></Posts>
      </div>
    </div>
  );
}

export default Home;
