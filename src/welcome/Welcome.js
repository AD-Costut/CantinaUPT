import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import "./headerMenuStyles.css";
import uptHeaderLogo from "../designFIles/Upt_little.png";

export const WelcomeNavBar = ({ setShowContent, showContent }) => {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("accessToken"));

  const handleLogOut = () => {
    localStorage.removeItem("accessToken");
    navigate("/login");
  };

  return (
    <div className="header-style">
      <header id="header-welcome">
        <div className="cantina-link" onClick={() => setShowContent("welcome")}>
          <h2>Cantina</h2>
          <img src={uptHeaderLogo} alt="Cantina Logo" className="header-logo" />
        </div>
        <nav className="menu">
          <div style={{ paddingRight: "3rem" }}>
            <a
              className={
                showContent === "meniu" ? "tab-selected" : "tab-unselected"
              }
              onClick={() => setShowContent("meniu")}
            >
              <p>MENIU</p>
            </a>
          </div>
          <div style={{ paddingRight: "3rem" }}>
            <a
              className={
                showContent === "orar" ? "tab-selected" : "tab-unselected"
              }
              onClick={() => setShowContent("orar")}
            >
              <p>ORAR</p>
            </a>
          </div>
          <div style={{ paddingRight: "3rem" }}>
            <a
              className={
                showContent === "contact" ? "tab-selected" : "tab-unselected"
              }
              onClick={() => {
                setShowContent("contact");
              }}
            >
              <p>CONTACT</p>
            </a>
          </div>
          {isLoggedIn && (
            <div style={{ paddingRight: "3rem" }}>
              <a className="tab-unselected" onClick={handleLogOut}>
                <p>DECONECTARE</p>
              </a>
            </div>
          )}
        </nav>
      </header>
    </div>
  );
};
