import React from "react";
import "./Navbar.css";

export default function Navbar({ setPage, loggedInUser }) {
  console.log("Udeer" + loggedInUser);
  return (
    <nav>
      <p>FIXIT - Civic Issue Reporter</p>

      {!loggedInUser ? (
        <>
          <button onClick={() => setPage("login")}>Login</button>
          <button onClick={() => setPage("register")}>Register</button>
        </>
      ) : (
        <>
          <p>Welcome {loggedInUser}</p>
          <button onClick={() => setPage("logout")}>Logout</button>
          <button onClick={() => setPage("submit")}>Submit</button>
          <button onClick={() => setPage("list")}>View</button>
        </>
      )}
    </nav>
  );
}
