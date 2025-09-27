export default function ProductCard({ image, name, description }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 text-center hover:scale-105 transition">
      <img src={image} alt={name} className="w-32 h-32 mx-auto mb-4" />
      <h3 className="text-xl font-semibold">{name}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
