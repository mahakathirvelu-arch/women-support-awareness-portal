import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API_BASE_URL from "../api";

function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API_BASE_URL + "/api/resources/" + id)
      .then((response) => {
        if (!response.ok) throw new Error("Resource kidaikkala");
        return response.json();
      })
      .then(setResource)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <main>
     <nav className="top-nav">
  <Link className="brand" to="/">HerSupport</Link>
  <div>
    <Link to="/resources">All resources</Link>
    <Link to="/admin/login">Admin</Link>
  </div>
</nav>
      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}

      {resource && (
        <>
          <h1>{resource.title}</h1>
          <p>Category: {resource.category}</p>
          <p>{resource.description}</p>

          {resource.contactNumber && (
            <p>Contact: {resource.contactNumber}</p>
          )}

          {resource.websiteLink && (
            <p>
              Website:{" "}
              <a href={resource.websiteLink} target="_blank" rel="noreferrer">
                {resource.websiteLink}
              </a>
            </p>
          )}
        </>
      )}
    </main>
  );
}

export default ResourceDetails;