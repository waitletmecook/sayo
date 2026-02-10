import Link from "next/link";

export default function DishCard({ dish }) {
  return (
    <Link href={`/menu/${dish.id}`}>
      <div className="group relative rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden cursor-pointer">
        {/* Изображение с градиентом */}
        <div className="relative h-60 overflow-hidden">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
        </div>

        {/* Контент */}
        <div className="p-6 flex flex-col justify-between h-48">
          <div>
            <h3 className="text-xl font-serif text-gray-900 group-hover:text-[#6b4c3b] transition-colors duration-300">
              {dish.name}
            </h3>
            <p className="text-gray-500 text-m mt-2 line-clamp-3">
              {dish.description}
            </p>
          </div>

          <p className="mt-2 font-bold text-lg text-[#3b2f2f]">
            {dish.price}
          </p>
        </div>
      </div>
    </Link>
  );
}
