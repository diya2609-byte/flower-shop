
function About() {
  return (
    <section className="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700"
          alt="Fresh flower arrangement"
        />
      </div>

      <div className="about-content">
        <p className="tagline">ABOUT BLOOM & BLOSSOM</p>

        <h2>Bringing Beauty Through Flowers</h2>

        <p>
          At Bloom & Blossom, we believe every flower tells a story.
          We create beautiful flower arrangements using fresh blooms
          to make your special moments unforgettable.
        </p>

        <button className="primary-btn">
          Learn More
        </button>
      </div>
    </section>
  );
}

export default About;
