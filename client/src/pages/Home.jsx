import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <h1>Women Support and Awareness Portal</h1>
      <p>
        Women’s rights, government schemes, helplines, and support organizations
        pathina verified information-a inga browse pannalaam.
      </p>

      <h2>Explore resources</h2>
      <ul>
        <li><Link to="/resources?category=Rights">Women’s Rights</Link></li>
        <li><Link to="/resources?category=Scheme">Government Schemes</Link></li>
        <li><Link to="/resources?category=Helpline">Helplines</Link></li>
        <li><Link to="/resources?category=Organization">Support Organizations</Link></li>
      </ul>

      <Link to="/resources">View all resources</Link>
    </main>
  );
}

export default Home;