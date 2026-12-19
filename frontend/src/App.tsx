
import { useEffect, useState } from "react";
import {
  Search,
  Wrench,
  Home,
  Zap,
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  Menu,
} from "lucide-react";
import "./App.css";

interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: number;
}

const API_URL = "http://localhost:8000";

function App() {
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState("");
  const [apiStatus, setApiStatus] = useState("Connecting");

  // Connect frontend to FastAPI backend
  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((res) => {
        if (!res.ok) throw new Error("API unavailable");
        return res.json();
      })
      .then(() => setApiStatus("Connected"))
      .catch(() => setApiStatus("Offline"));

    fetch(`${API_URL}/api/services`)
      .then((res) => {
        if (!res.ok) throw new Error("Unable to fetch services");
        return res.json();
      })
      .then((data) => setServices(data))
      .catch((error) => console.error(error));
  }, []);

  // Search functionality
  const filteredServices = services.filter((service) =>
    `${service.name} ${service.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <a href="/" className="brand">
          <span className="brand-icon">S</span>
          ServiceHub
        </a>

        <div className="nav-links">
          <a href="#services">Explore Services</a>
          <a href="#business">For Businesses</a>
          <a href="/login">Login</a>
          <a href="/register" className="nav-button">
            Get Started
          </a>
        </div>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu />
        </button>
      </nav>

      <main>

        {/* Hero section */}
        <section className="hero">
          <div className="hero-content">

            <span className="eyebrow">
              YOUR SERVICES, SIMPLIFIED
            </span>

            <h1>
              Find the right service.
              <br />
              <span>Book with confidence.</span>
            </h1>

            <p>
              Discover trusted professionals, compare services,
              and schedule appointments with ease.
            </p>

            <div className="search-box">
              <Search size={21} />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="What service are you looking for?"
              />

              <button
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Search
              </button>
            </div>

            <div className="trust-info">
              <ShieldCheck size={18} />
              Simple booking. Secure payments. Trusted providers.
            </div>

          </div>
        </section>

        {/* Categories */}
        <section className="categories">
          <div className="section-heading">
            <span>EXPLORE</span>
            <h2>What do you need today?</h2>
          </div>

          <div className="category-grid">

            <div className="category-card">
              <Wrench />
              <h3>Repairs</h3>
              <p>Professional repair services</p>
            </div>

            <div className="category-card">
              <Home />
              <h3>Home Services</h3>
              <p>Make your home better</p>
            </div>

            <div className="category-card">
              <Zap />
              <h3>Electrical</h3>
              <p>Expert electrical assistance</p>
            </div>

            <div className="category-card">
              <CalendarDays />
              <h3>Appointments</h3>
              <p>Book a professional</p>
            </div>

          </div>
        </section>

        {/* Services */}
        <section className="services-section" id="services">

          <div className="section-heading">
            <span>DISCOVER</span>
            <h2>Popular services</h2>
            <p>
              Find the right professional for your needs.
            </p>
          </div>

          <div className="service-grid">

            {filteredServices.map((service) => (
              <article className="service-card" key={service.id}>

                <div className="service-icon">
                  <Wrench size={27} />
                </div>

                <span className="service-category">
                  {service.category}
                </span>

                <h3>{service.name}</h3>

                <p>{service.duration} minutes</p>

                <div className="service-footer">

                  <strong>₹{service.price}</strong>

                  <button
                    onClick={() =>
                      alert(
                        `Booking flow for ${service.name} coming next!`
                      )
                    }
                  >
                    Book now
                    <ArrowRight size={16} />
                  </button>

                </div>

              </article>
            ))}

          </div>

          {services.length === 0 && (
            <p className="empty-state">
              {apiStatus === "Offline"
                ? "Backend is unavailable. Start the FastAPI server."
                : "Loading services..."}
            </p>
          )}

          {services.length > 0 && filteredServices.length === 0 && (
            <p className="empty-state">
              No matching services found.
            </p>
          )}

        </section>

        {/* Business registration */}
        <section className="business-section" id="business">

          <div>
            <span>GROW YOUR BUSINESS</span>

            <h2>Are you a service provider?</h2>

            <p>
              Bring your business online. Manage bookings,
              customers and payments from one dashboard.
            </p>
          </div>

          <a href="/register-business">
            Register your business
            <ArrowRight size={18} />
          </a>

        </section>

      </main>

      {/* Footer */}
      <footer>
        <strong>ServiceHub</strong>

        <span>Making service booking simpler.</span>

        <span className="api-status">
          API: {apiStatus}
        </span>
      </footer>

    </div>
  );
}

export default App;
