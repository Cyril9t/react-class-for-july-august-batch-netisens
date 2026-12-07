import { useState } from "react";
import Login from "../pages/Login"
import Register from "../pages/Register"

export default function Auth() {
  const [currentPage, setCurrentPage] = useState("login");

  const switchPage = () => {
    setCurrentPage((prev) => prev === "login" ? "register" : "login");
  };

  return (
    <>
      {currentPage === "login" ? (
        <Login onSwitch={switchPage} />
      ) : (
        <Register onSwitch={switchPage} />
      )}
    </>
  );
}