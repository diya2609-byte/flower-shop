
function WhyChooseUs() {
  const features = [
    {
      icon: "🌸",
      title: "Fresh Flowers",
      description: "We use fresh and beautiful flowers every day."
    },
    {
      icon: "🚚",
      title: "Fast Delivery",
      description: "We deliver your flowers safely and on time."
    },
    {
      icon: "💝",
      title: "Beautiful Designs",
      description: "Every bouquet is carefully designed with love."
    }
  ];

  return (
    <section className="why-choose-us">
      <h2>Why Choose Us?</h2>
      <p>Making every moment more beautiful with fresh flowers.</p>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <span>{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
