import { FaMapMarkerAlt, FaClock, FaPhone, FaWifi, FaCar, FaTruck } from "react-icons/fa";

export default function Contacts() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20 space-y-20">
      {/* Заголовок */}
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-serif text-gray-900">Где нас найти</h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto">
          Приходите в нашу кофейню и наслаждайтесь уютной атмосферой, качественным кофе и десертами.
        </p>
      </div>

      {/* Контакты */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col items-center text-center">
          <FaMapMarkerAlt className="text-4xl text-[#6b4c3b] mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Адрес</h2>
          <p className="text-gray-600">г. Москва, ул. Примерная, 12</p>
        </div>
        <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col items-center text-center">
          <FaClock className="text-4xl text-[#6b4c3b] mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Часы работы</h2>
          <p className="text-gray-600">Пн–Вс: 8:00 – 22:00</p>
        </div>
        <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col items-center text-center">
          <FaPhone className="text-4xl text-[#6b4c3b] mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Телефон</h2>
          <p className="text-gray-600">+7 (999) 123-45-67</p>
        </div>
      </div>

      {/* Интерактивная карта */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-[#f5c45c]/20 via-[#3b2f2f]/20 to-[#f5c45c]/20 pointer-events-none rounded-3xl z-10"></div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d288.70261952538146!2d37.589383341793074!3d55.77812014619088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54a22807ec467%3A0x577c5d9fd67aa950!2zMi3RjyDQnNC40YPRgdGB0LrQsNGPINGD0LsuLCAxLzEwINGB0YLRgNC-0LXQvdC40LUgMiwg0JzQvtGB0LrQstCwLCDQoNC-0YHRgdC40Y8sIDEyNTA0Nw!5e0!3m2!1sru!2sse!4v1770764919540!5m2!1sru!2sse"
          width="100%"
          height="500"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="relative z-0"
        ></iframe>
      </div>

      {/* Дополнительно */}
      <div className="space-y-8 text-center">
        <h2 className="text-4xl font-semibold text-gray-900">Что вас ждёт</h2>
        <div className="grid md:grid-cols-3 gap-8 mt-6">
          <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col items-center text-center">
            <FaWifi className="text-4xl text-[#6b4c3b] mb-4" />
            <p className="font-semibold text-lg mb-2">Wi-Fi</p>
            <p className="text-gray-500">Быстрый бесплатный интернет для работы и отдыха</p>
          </div>
          <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col items-center text-center">
            <FaCar className="text-4xl text-[#6b4c3b] mb-4" />
            <p className="font-semibold text-lg mb-2">Парковка</p>
            <p className="text-gray-500">Удобная парковка для посетителей кофейни</p>
          </div>
          <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col items-center text-center">
            <FaTruck className="text-4xl text-[#6b4c3b] mb-4" />
            <p className="font-semibold text-lg mb-2">Доставка</p>
            <p className="text-gray-500">Ваш любимый кофе и десерты прямо к двери</p>
          </div>
        </div>
      </div>
    </div>
  );
}
