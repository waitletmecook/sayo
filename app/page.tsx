import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16">

      {/* HERO */}
      <section className="relative h-[520px] flex items-center justify-center text-center">
        <img
          src="/coffee.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative text-white max-w-2xl">
          <h1 className="text-5xl font-bold mb-6">
            Кофе, который становится привычкой
          </h1>

          <p className="text-lg mb-8">
            SAYŌ — это место, где утро начинается с аромата свежесмолотого кофе,
            спокойной музыки и ощущения, что ты в правильном месте.
          </p>

          <Link
            href="/menu"
            className="bg-white text-black px-8 py-4 rounded-full shadow-lg hover:scale-105 transition"
          >
            Смотреть меню
          </Link>
        </div>
      </section>

      {/* ABOUT BLOCK */}
      <section className="max-w-5xl mx-auto text-center px-6">
        <h2 className="text-3xl mb-6">Про атмосферу</h2>

        <p className="text-lg leading-relaxed text-gray-700">
          Мы создаем не просто кофе — мы создаем состояние.
          Уютный свет, спокойствие, аромат свежей выпечки и зерна,
          которое обжаривается с вниманием к каждой детали.
        </p>
      </section>

      {/* PREMIUM CARDS */}
      <section className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {["Отборные зерна", "Авторские десерты", "Уютная атмосфера"].map((t) => (
          <div
            key={t}
            className="
              p-8
              rounded-3xl
              bg-white/70
              backdrop-blur-md
              shadow-md
              hover:shadow-xl
              transition
            "
          >
            <h3 className="text-xl mb-3">{t}</h3>
            <p className="text-gray-600">
              Мы уделяем внимание деталям, которые формируют настоящий опыт.
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
