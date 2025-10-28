import { logout } from "../api/api";

export default function Logout({ setLoggedInUser, setRole, setPage }) {
  const handleLogout = async (e) => {
    e.preventDefault();
    await logout();
    setLoggedInUser(null);
    setRole("");
    setPage("login");
  };
  return (
    <div>
      <h2>Logout</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
