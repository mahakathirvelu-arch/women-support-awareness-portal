import { Link } from "react-router-dom";

const categories = [
  { title: "Women’s Rights", category: "Rights", icon: "⚖️" },
  { title: "Government Schemes", category: "Scheme", icon: "🌿" },
  { title: "Helplines", category: "Helpline", icon: "☎️" },
  { title: "Support Organizations", category: "Organization", icon: "🤝" },
];

function Home() {
  return (
    <main className="home-page">
      <nav className="top-nav">
        <Link className="brand" to="/">HerSupport</Link>
        <div>
          <Link to="/resources">Explore resources</Link>
          <Link to="/admin/login">Admin</Link>
        </div>
      </nav>

      <section className="hero">
        <p className="eyebrow">AWARENESS • SUPPORT • EMPOWERMENT</p>
        <h1>Find trusted support, all in one place.</h1>
        <p className="hero-text">
          Explore information about women’s rights, government schemes,
          helplines, and support organizations.
        </p>
        <Link className="primary-link" to="/resources">Explore resources</Link>
      </section>

      <section className="category-section">
        <p className="eyebrow">START EXPLORING</p>
        <h2>Find the information you need</h2>

        <div className="category-grid">
          {categories.map((item) => (
            <Link
              className="category-card"
              key={item.category}
              to={`/resources?category=${item.category}`}
            >
              <span className="category-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <span className="card-arrow">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="home-footer">
        Information should be verified with official sources before use.
      </footer>
    </main>
  );
}

export default Home;