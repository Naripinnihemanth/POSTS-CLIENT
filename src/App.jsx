import React from "react";
import "./index.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Help from "./pages/Help";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Protect from "./components/Protect";
import Error from "./pages/Error";
function App() {
  function Logout() {
    localStorage.clear();
    return <Navigate to={"/login"} />;
  }
  function RegisterHandle() {
    return <Signup />;
  }
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route
          path="/profile"
          element={
            <Protect>
              <Profile />
            </Protect>
          }
        ></Route>
        <Route path="/help" element={<Help />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/logout" element={<Logout />}></Route>
        <Route path="/signup" element={<RegisterHandle />}></Route>
        <Route path="*" element={<Error />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
