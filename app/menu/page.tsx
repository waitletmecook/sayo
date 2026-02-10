import { dishes } from "../data/dishes";
import DishCard from "../components/DishCard";

export default function Menu() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-5xl md:text-6xl font-serif text-center text-gray-900 mb-4 tracking-wide">
        Меню
      </h1>

      <p className="text-center text-gray-500 text-lg md:text-xl mb-12">
        Напитки и десерты, созданные для удовольствия и отдыха
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {dishes.map((dish) => (
          <div
            key={dish.id}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden transform hover:-translate-y-1"
          >
            <DishCard dish={dish} />
          </div>
        ))}
      </div>
    </div>
  );
}
