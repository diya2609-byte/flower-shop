
function FeaturedFlowers() {
  const flowers = [
    {
      name: "Rose Bouquet",
      price: "₹499",
      image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=500"
    },
    {
      name: "Pink Tulips",
      price: "₹599",
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=500"
    },
    {
      name: "Sunflower Bouquet",
      price: "₹399",
      image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=500"
    }
  ];

  return (
    <section className="featured">
      <h2>Our Beautiful Flowers</h2>
      <p>Fresh flowers for every special occasion.</p>

      <div className="flower-grid">
        {flowers.map((flower, index) => (
          <div className="flower-card" key={index}>
            <img src={flower.image} alt={flower.name} />
            <h3>{flower.name}</h3>
            <p>{flower.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedFlowers;
