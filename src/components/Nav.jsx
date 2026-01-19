import React from "react";
import { FaSearch } from "react-icons/fa";
import "../CSS/Nav.css";
import { TbCategoryPlus } from "react-icons/tb";
import { IoMdNotifications } from "react-icons/io";
function Nav() {
  return (
    <div className="navbar">
      <div className="search-bar">
        <FaSearch className="search-icon" />
        <input type="text" id="input" name="input" />
      </div>
      <ul className="categories">
        <li className="active">Home</li>
        <li>Search</li>
        <li>Profile</li>
      </ul>
      <div className="icons">
        <IoMdNotifications />
        <TbCategoryPlus />
      </div>
    </div>
  );
}

export default Nav;
