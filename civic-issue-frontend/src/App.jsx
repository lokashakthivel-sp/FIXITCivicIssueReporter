import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import Register from "./pages/Register";
import SubmitIssue from "./pages/SubmitIssue";
import IssueList from "./pages/IssueList";
import "./App.css";
import Footer from "./components/Footer";

function App() {
  const [page, setPage] = useState("login");
  const [loggedInUser, setLoggedInUser] = useState("");
  const [role, setRole] = useState("");

  let content;
  switch (page) {
    case "login":
      content = (
        <Login
          setLoggedInUser={setLoggedInUser}
          setRole={setRole}
          setPage={setPage}
        />
      );
      break;
    case "register":
      content = <Register />;
      break;
    case "logout":
      content = (
        <Logout
          setLoggedInUser={setLoggedInUser}
          setRole={setRole}
          setPage={setPage}
        />
      );
      break;
    case "submit":
      content = <SubmitIssue loggedInUser={loggedInUser} />;
      break;
    case "list":
      content = <IssueList role={role} />;
      break;
    default:
      content = <Login setLoggedInUser={setLoggedInUser} />;
  }

  return (
    <div>
      <Navbar setPage={setPage} loggedInUser={loggedInUser} />
      <main>{content}</main>
      <Footer />
    </div>
  );
}

export default App;
