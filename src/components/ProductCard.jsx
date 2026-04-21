export default function ProductCard({ name, image }) {
  return (
    <div className="group border-2 border-green-800 rounded-xl p-3 bg-white shadow-sm hover:shadow-lg transition duration-300">
      <div className="overflow-hidden rounded-lg border-2 border-green-700">
        <img
          src={image}
          alt={name}
          className="w-full h-64 object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <p className="mt-3 text-center text-gray-800 font-medium text-sm md:text-base">
        {name}
      </p>
    </div>
  );
}
