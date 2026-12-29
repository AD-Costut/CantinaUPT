import { useLocation } from "react-router-dom";
import { isDemo } from "./demo";
import "./DemoBanner.css";

export const DemoBanner = () => {
  const { pathname } = useLocation();
  if (!isDemo) return null;

  return (
    <div className="demo-banner" role="status">
      <b>Demo with sample data.</b>{" "}
      {pathname === "/login" ? (
        <>
          Log in as <code>student@student.upt.ro</code>, <code>admin@upt.ro</code>{" "}
          or <code>vizitator@example.com</code>, with any password.
        </>
      ) : (
        "No real orders are placed."
      )}
    </div>
  );
};
