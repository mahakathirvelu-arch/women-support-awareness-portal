import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API_BASE_URL from "../api";

const API = API_BASE_URL + "/api/resources";

function ResourceForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    contactNumber: "",
    websiteLink: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isEditing) return;

    fetch(`${API}/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error("Resource load aagala");
        return response.json();
      })
      .then((data) => {
        setForm({
          title: data.title || "",
          category: data.category || "",
          description: data.description || "",
          contactNumber: data.contactNumber || "",
          websiteLink: data.websiteLink || "",
        });
      })
      .catch((err) => setError(err.message));
  }, [id, isEditing]);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const token = localStorage.getItem("adminToken");

    try {
      const response = await fetch(
        isEditing ? `${API}/${id}` : API,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Save aagala");

      navigate("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <Link to="/admin">Back to dashboard</Link>
      <h1>{isEditing ? "Edit Resource" : "Add Resource"}</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input name="title" value={form.title} onChange={updateField} required />
        </label>

        <label>
          Category
          <select name="category" value={form.category} onChange={updateField} required>
            <option value="">Select a category</option>
            <option value="Rights">Women’s Rights</option>
            <option value="Scheme">Government Schemes</option>
            <option value="Helpline">Helplines</option>
            <option value="Organization">Support Organizations</option>
          </select>
        </label>

        <label>
          Description (minimum 20 characters)
          <textarea
            name="description"
            value={form.description}
            onChange={updateField}
            minLength={20}
            required
          />
        </label>

        <label>
          Contact number (optional)
          <input
            name="contactNumber"
            type="tel"
            value={form.contactNumber}
            onChange={updateField}
          />
        </label>

        <label>
          Website link (optional)
          <input
            name="websiteLink"
            type="url"
            value={form.websiteLink}
            onChange={updateField}
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : isEditing ? "Save changes" : "Add resource"}
        </button>
        {error && <p role="alert">{error}</p>}
      </form>
    </main>
  );
}

export default ResourceForm;