import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import API_BASE_URL from "../api";

function Resources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const search = searchParams.get("search") || "";

  useEffect(() => {
    fetch(API_BASE_URL + "/api/resources")
      .then((response) => {
        if (!response.ok) throw new Error("Resources load aagala");
        return response.json();
      })
      .then(setResources)
      .catch(() => setError("Resources load aagala. Backend running-aa check pannunga."))
      .finally(() => setLoading(false));
  }, []);

  const filteredResources = resources.filter((resource) => {
    const matchesCategory = !category || resource.category === category;
    const matchesSearch = resource.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main>
      
      <nav className="top-nav">
  <Link className="brand" to="/">HerSupport</Link>
  <div>
    <Link to="/resources">Resources</Link>
    <Link to="/admin/login">Admin</Link>
  </div>
</nav>

<section className="page-heading">
  <p className="eyebrow">YOUR GUIDE TO SUPPORT</p>
  <h1>Explore resources</h1>
  <p>Browse trusted information by title or category.</p>
</section>

      <label>
        Search by title:{" "}
        <input
          value={search}
          onChange={(event) =>
            setSearchParams({ category, search: event.target.value })
          }
          placeholder="Search resources"
        />
      </label>

      <label>
        {" "}Category:{" "}
        <select
          value={category}
          onChange={(event) =>
            setSearchParams({ category: event.target.value, search })
          }
        >
          <option value="">All categories</option>
          <option value="Rights">Women’s Rights</option>
          <option value="Scheme">Government Schemes</option>
          <option value="Helpline">Helplines</option>
          <option value="Organization">Support Organizations</option>
        </select>
      </label>

      {loading && <p>Loading resources...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && filteredResources.length === 0 && (
        <p>No resources yet. Admin login panni add pannunga.</p>
      )}

      <ul>
        {filteredResources.map((resource) => (
          <li key={resource._id}>
            <h2>
              <Link to={`/resources/${resource._id}`}>{resource.title}</Link>
            </h2>
            <p>Category: {resource.category}</p>
            <p>{resource.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Resources;