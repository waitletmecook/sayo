export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-16">
      {/* Заголовок */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-serif text-gray-900">О нас</h1>
        <p className="text-gray-500 text-lg">
          SAYŌ — это уютная кофейня, где каждый глоток кофе создаёт настроение.
        </p>
      </div>

      {/* История */}
      <div className="flex flex-col md:flex-row items-center gap-10">
        <img
          src="/coffee.jpg"
          alt="Наш интерьер"
          className="w-full md:w-1/2 rounded-3xl shadow-lg object-cover"
        />
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-3xl font-semibold text-gray-900">Наша история</h2>
          <p className="text-gray-600 text-lg">
            SAYŌ была основана с идеей создать место, где каждый посетитель может почувствовать уют,
            насладиться ароматным кофе и отдохнуть от суеты. Наш путь начался с маленькой мечты —
            привнести японскую эстетику и минимализм в повседневную кофейную культуру.
          </p>
        </div>
      </div>

      {/* Миссия и ценности */}
      <div className="space-y-6 text-center">
        <h2 className="text-3xl font-semibold text-gray-900">Наша миссия</h2>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Мы верим, что кофе — это не просто напиток, а ритуал, вдохновение и маленькая радость каждый день. 
          Мы выбираем только высококачественные зерна, уделяем внимание каждой детали и создаём атмосферу,
          в которой хочется оставаться.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">
            <h3 className="font-semibold text-xl mb-2">Качество</h3>
            <p className="text-gray-500">Только отборные зерна и свежие ингредиенты в каждом напитке.</p>
          </div>
          <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">
            <h3 className="font-semibold text-xl mb-2">Атмосфера</h3>
            <p className="text-gray-500">Уют и комфорт, чтобы каждый визит был особенным.</p>
          </div>
          <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition">
            <h3 className="font-semibold text-xl mb-2">Вдохновение</h3>
            <p className="text-gray-500">Каждая чашка кофе — маленький ритуал для души и настроения.</p>
          </div>
        </div>
      </div>

      {/* Команда */}
      <div className="space-y-6">
        <h2 className="text-3xl font-semibold text-gray-900 text-center">Наша команда</h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto">
          За каждым глотком кофе стоит команда энтузиастов, которые любят своё дело и создают для вас
          атмосферу комфорта и вдохновения.
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6">
          <div className="text-center">
            <img src="/team1.jpg" alt="Команда" className="w-full h-52 object-cover rounded-2xl shadow-md" />
            <p className="mt-3 font-semibold">Александра</p>
            <p className="text-gray-500 text-sm">Бариста</p>
          </div>
          <div className="text-center">
            <img src="/team2.jpg" alt="Команда" className="w-full h-52 object-cover rounded-2xl shadow-md" />
            <p className="mt-3 font-semibold">Дмитрий</p>
            <p className="text-gray-500 text-sm">Кофейный эксперт</p>
          </div>
          <div className="text-center">
            <img src="/team3.jpg" alt="Команда" className="w-full h-52 object-cover rounded-2xl shadow-md" />
            <p className="mt-3 font-semibold">Мария</p>
            <p className="text-gray-500 text-sm">Десерты</p>
          </div>
          <div className="text-center">
            <img src="/team4.jpg" alt="Команда" className="w-full h-52 object-cover rounded-2xl shadow-md" />
            <p className="mt-3 font-semibold">Иван</p>
            <p className="text-gray-500 text-sm">Менеджер кафе</p>
          </div>
        </div>
      </div>
    </div>
  );
}
