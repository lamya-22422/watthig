// src/assets/components/SearchProperty.jsx
import React, { useState } from "react";
import { Star, Mic } from "lucide-react";
import land1 from "../image/land1.jpg";
import land2 from "../image/land2.jpg";
import land3 from "../image/land3.jpg";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const SearchProperty = () => {
  const [properties, setProperties] = useState([
    {
      id: 1,
      title: "أرض في الحبيل",
      area: 250,
      price: 30000,
      owner: "خالد صالح",
      status: "موثق",
      favorite: false,
      image: land1,
      location: "الجامعة",
    },
    {
      id: 2,
      title: "أرض في الضباب",
      area: 400,
      price: 60000,
      owner: "سعاد محمد",
      status: "جارى التوثيق",
      favorite: true,
      image: land2,
      location: "الضباب",
    },
    {
      id: 3,
      title: "أرض في صبر",
      area: 180,
      price: 25000,
      owner: "أحمد علي",
      status: "غير موثق",
      favorite: false,
      image: land3,
      location: "المجليه",
    },
  ]);

  const [filters, setFilters] = useState({
    searchText: "",
    location: "",
    priceFrom: "",
    priceTo: "",
    areaFrom: "",
    areaTo: "",
  });

  const [listening, setListening] = useState(false);
  const [mapLocation, setMapLocation] = useState("Taiz,Yemen"); // لإظهار الخريطة

  const handleVoiceSearch = () => {
    if (!SpeechRecognition) {
      alert("متصفحك لا يدعم البحث الصوتي");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "ar-SA";
    recognition.interimResults = false;
    recognition.start();
    setListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setFilters((prev) => ({ ...prev, searchText: transcript }));
    };

    recognition.onend = () => setListening(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const toggleFavorite = (id) => {
    setProperties(
      properties.map((p) =>
        p.id === id ? { ...p, favorite: !p.favorite } : p
      )
    );
  };

  const filteredProperties = properties.filter((p) => {
    const matchesSearch =
      filters.searchText === "" || p.title.includes(filters.searchText);
    const matchesLocation =
      filters.location === "" || p.location.includes(filters.location);
    const matchesPrice =
      (!filters.priceFrom || p.price >= parseInt(filters.priceFrom)) &&
      (!filters.priceTo || p.price <= parseInt(filters.priceTo));
    const matchesArea =
      (!filters.areaFrom || p.area >= parseInt(filters.areaFrom)) &&
      (!filters.areaTo || p.area <= parseInt(filters.areaTo));

    return matchesSearch && matchesLocation && matchesPrice && matchesArea;
  });

  // جميع مديريات تعز المدينة
  const districts = [
    "المدينة القديمة",
    "الجحملية",
    "المطار القديم",
    "التربة",
    "عصيفرة",
    "الضباب",
    "المجليه",
    "الجامعة",
    "المظفر",
    "القاهره",
  ];

  // عند الضغط على مديرية يتم تحديث موقع الخريطة
  const handleDistrictClick = (district) => {
    setMapLocation(`${district}, Taiz, Yemen`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen mt-20">

      {/* 📝 فورم البحث داخل إطار */}
      <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8 shadow-lg">
        <form className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          <input
            type="text"
            name="searchText"
            placeholder="اسم العقار أو الأرض"
            value={filters.searchText}
            onChange={handleChange}
            className="border p-2 rounded-lg col-span-2"
          />
          <input
            type="text"
            name="location"
            placeholder="المديرية"
            value={filters.location}
            onChange={handleChange}
            className="border p-2 rounded-lg"
          />
          <input
            type="number"
            name="priceFrom"
            placeholder="السعر من"
            value={filters.priceFrom}
            onChange={handleChange}
            className="border p-2 rounded-lg"
          />
          <input
            type="number"
            name="priceTo"
            placeholder="السعر إلى"
            value={filters.priceTo}
            onChange={handleChange}
            className="border p-2 rounded-lg"
          />
          <input
            type="number"
            name="areaFrom"
            placeholder="المساحة من"
            value={filters.areaFrom}
            onChange={handleChange}
            className="border p-2 rounded-lg"
          />
          <input
            type="number"
            name="areaTo"
            placeholder="المساحة إلى"
            value={filters.areaTo}
            onChange={handleChange}
            className="border p-2 rounded-lg"
          />

          {/* أزرار البحث والبحث الصوتي بجانب بعض */}
          <div className="flex col-span-2 gap-2">
            <button
              type="button"
              onClick={() => console.log("Search clicked")}
              className="bg-blue-600 text-white rounded-lg p-2 hover:bg-blue-700 flex-1"
            >
              بحث
            </button>
            <button
              type="button"
              onClick={handleVoiceSearch}
              className={`flex items-center justify-center border rounded-lg p-2 flex-1 ${
                listening ? "bg-green-200" : "bg-white"
              }`}
            >
              <Mic size={20} />
              <span className="mr-2">
                {listening ? "جاري الاستماع..." : "صوت"}
              </span>
            </button>
          </div>
        </form>
      </div>

      {/* الخريطة والمديريات */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {/* المديريات */}
        <div className="bg-white shadow-lg rounded-xl p-4 max-h-80 overflow-y-auto">
          <h2 className="text-xl font-bold mb-4" style={{ color: "#112738" }}>
            مديريات تعز
          </h2>
          <ul className="space-y-2">
            {districts.map((d, i) => (
              <li
                key={i}
                onClick={() => handleDistrictClick(d)}
                className="p-2 rounded-lg border hover:bg-gray-100 cursor-pointer"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>

        {/* الخريطة */}
        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <iframe
            title="map"
            width="100%"
            height="100%"
            className="h-80"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              mapLocation
            )}&output=embed`}
          ></iframe>
        </div>
      </div>

      {/* نتائج البحث */}
      <h1
        className="text-3xl font-bold text-center my-8"
        style={{ color: "#112738" }}
      >
        نتيـــجة البحــث
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProperties.map((prop) => (
          <div
            key={prop.id}
            className="bg-white rounded-xl shadow-lg p-4 flex flex-col transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <img
              src={prop.image}
              alt={prop.title}
              className="rounded-lg mb-3 w-full h-48 object-cover"
            />
            <h3 className="text-xl font-bold" style={{ color: "#112738" }}>
              {prop.title}
            </h3>
            <p>المساحة: {prop.area} متر²</p>
            <p>السعر: {prop.price} $</p>
            <p>صاحب العقار: {prop.owner}</p>
            <p>
              الحالة:{" "}
              <span
                className="font-semibold"
                style={{
                  color:
                    prop.status === "موثق"
                      ? "#112738"
                      : prop.status === "جارى التوثيق"
                      ? "#eab308"
                      : "#dc2626",
                }}
              >
                {prop.status}
              </span>
            </p>
            <button
              onClick={() => toggleFavorite(prop.id)}
              className="mt-2 flex items-center gap-2 self-start text-gray-500 hover:text-yellow-500"
            >
              <Star
                size={20}
                className={prop.favorite ? "fill-yellow-400 text-yellow-400" : ""}
              />
              {prop.favorite ? "مميز" : "تمييز"}
            </button>
            <button
              className="mt-2 text-white py-2 rounded-lg transition"
              style={{ backgroundColor: "#112738" }}
            >
              معرفة المزيد
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchProperty;
