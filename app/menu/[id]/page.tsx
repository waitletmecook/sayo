import { dishes } from "../../data/dishes"; 
import Link from "next/link";

export default async function DishPage({ params }) {
  const { id } = await params;
  const dish = dishes.find((d) => d.id === id);

  if (!dish) return <div>Блюдо не найдено</div>;

  // Похожие блюда
  const recommended = dishes.filter(d => d.id !== id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
      {/* Основной блок */}
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Изображение */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition transform hover:scale-105">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
        </div>

        {/* Описание */}
        <div className="space-y-6">
          <h1 className="text-5xl font-serif text-gray-900">{dish.name}</h1>

          <p className="text-gray-700 text-lg leading-relaxed">
            Этот напиток готовится из отборных зерен арабики, раскрывая мягкий вкус,
            насыщенный аромат и бархатную текстуру. Идеально подходит для спокойного утра,
            деловой встречи или вечера в уютной атмосфере.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed">
            Наши бариста тщательно контролируют температуру молока, степень помола и время экстракции,
            чтобы каждая чашка была идеальной.
          </p>

          {/* Секция ингредиентов */}
          <div className="bg-gray-50 p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Ингредиенты и особенности</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>100% арабика премиум-сорта</li>
              <li>Натуральное молоко и сиропы</li>
              <li>Подача в керамической чашке для идеального вкуса</li>
              <li>Идеально сбалансированный аромат и текстура</li>
            </ul>
          </div>

          {/* Цена и кнопка */}
          <div className="flex items-center gap-6 mt-4">
            <div className="text-3xl font-bold text-[#3b2f2f]">{dish.price}</div>
            <button className="px-6 py-3 rounded-full bg-black text-white shadow-lg hover:scale-105 transition transform">
              Добавить в корзину
            </button>
          </div>

          <Link
            href="/menu"
            className="inline-block mt-6 text-gray-500 hover:text-gray-900 transition"
          >
            ← Назад в меню
          </Link>
        </div>
      </div>

      {/* Рекомендации */}
      <div>
        <h2 className="text-3xl font-semibold mb-6 text-gray-900">Похожие блюда</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {recommended.map((item) => (
            <Link
              key={item.id}
              href={`/menu/${item.id}`}
              className="group rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-lg text-gray-900">{item.name}</h3>
                <p className="text-gray-500 mt-1">{item.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
