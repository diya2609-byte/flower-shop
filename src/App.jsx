
import './App.css';

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Bloom & Blossom</h2>

        <ul className="nav-links">
          <li>Home</li>
          <li>Flowers</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <button className="nav-btn">
          Shop Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <p className="tagline">
            WELCOME TO BLOOM & BLOSSOM
          </p>

          <h1>
            Flowers That Make
            <span> Every Moment Special</span>
          </h1>

          <p className="hero-description">
            Beautiful flowers for beautiful moments.
            Make your loved ones smile with our fresh flowers.
          </p>

          <button className="primary-btn">
            Explore Flowers
          </button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800"
            alt="Beautiful flower bouquet"
          />
        </div>

      </section>

      {/* Featured Flowers */}
      <section className="featured">
        <h2>Our Beautiful Flowers</h2>
        <p>Fresh flowers for every special occasion.</p>
      </section>

    </div>
  );
}

export default App;
