import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import "./headerMenuStyles.css";
import uptHeaderLogo from "../designFIles/Upt_little.png";

export const WelcomeNavBar = ({ setShowContent, showContent }) => {
  const navigate = useNavigate();
  const logOutDialog = useRef(null);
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
              <a className="tab-unselected" onClick={() => logOutDialog.current.showModal()}>
                <p>LOGOUT</p>
              </a>
            </div>
          )}
        </nav>
      </header>
      <dialog
        ref={logOutDialog}
        className="logout-dialog"
        aria-labelledby="logout-question"
      >
        <p id="logout-question">Ești sigur că vrei să te deconectezi?</p>
        <div className="logout-buttons">
          <button className="btn btn-primary" onClick={handleLogOut}>
            Da
          </button>
          <button
            className="btn btn-outline-secondary"
            onClick={() => logOutDialog.current.close()}
          >
            Nu
          </button>
        </div>
      </dialog>
    </div>
  );
};
