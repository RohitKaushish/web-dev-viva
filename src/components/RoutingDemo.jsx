import { Routes, Route, Link } from "react-router-dom";

const Home = () => (
  <div>
    <h3>Welcome Home</h3>
  </div>
);

const About = () => (
  <div>
    <h3>About Us Page</h3>
  </div>
);

const Contact = () => (
  <div>
    <h3> Contact Details</h3>
  </div>
);

export default function RoutingDemo() {
  return (
    <div>
      <h2>Navigation Pages</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}