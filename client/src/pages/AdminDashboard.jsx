import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";
const API = API_BASE_URL + "/api/resources";

function AdminDashboard() {
  const navigate = useNavigate();
  const [resources, setResources] = useState([]);
  const [error, setError] = useState("");

  async function loadResources() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error("Resources load aagala");
      setResources(await response.json());
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (!localStorage.getItem("adminToken")) {
      navigate("/admin/login");
      return;
    }
    loadResources();
  }, [navigate]);

  async function handleDelete(id) {
    if (!window.confirm("Indha resource-ai delete pannava?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Delete aagala");

      setResources((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  }

  return (
    <main>
      <h1>Admin Dashboard</h1>
      <button onClick={handleLogout}>Log out</button>
      {" "}
      <Link to="/admin/resources/new">Add resource</Link>

      {error && <p role="alert">{error}</p>}

      {resources.length === 0 ? (
        <p>Start building your support library by adding a helpful resource for visitors.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {resources.map((resource) => (
              <tr key={resource._id}>
                <td>{resource.title}</td>
                <td>{resource.category}</td>
                <td>
                  <Link to={`/admin/resources/${resource._id}/edit`}>Edit</Link>
                  {" | "}
                  <button onClick={() => handleDelete(resource._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}

export default AdminDashboard;