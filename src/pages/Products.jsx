import ProductCard from "../components/ProductCard";

export default function Products() {
  const products = [
    { image: "/images/toffee.png", name: "Bubble Toffee", description: "Sweet and chewy fun." },
    { image: "/images/candy.png", name: "Fruit Candy", description: "Bursting with fruity flavors." },
    { image: "/images/choco.png", name: "Choco Delight", description: "Smooth chocolate happiness." },
  ];

  return (
    <section className="py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">Our Products</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {products.map((p, i) => (
          <ProductCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}
