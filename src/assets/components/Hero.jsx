// src/assets/components/Hero.jsx
import React from "react";
import { Button } from "./ui/Button";
import { Home, Users, FileText, Search, Shield, FileCheck, Bot, MapPin } from "lucide-react";
import farmland from "../image/farmland.jpg";
import land2 from "../image/land2.jpg";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card";

// قسم Hero + Services + Stats + Consultation + FAQ في صفحة واحدة
export default function Hero() {
  // بيانات الخدمات
  const services = [
    { icon: Shield, title: "توثيق العقارات", description: "توثيق جميع أنواع العقارات والأراضي باستخدام تقنية البلوك تشين المتقدمة", features: ["أمان مطلق", "لا يمكن التلاعب", "توثيق فوري", "شفافية تامة"] },
    { icon: FileCheck, title: "التحقق من الوثائق", description: "نظام متطور للتحقق من صحة الوثائق وكشف التزوير باستخدام تقنيات الذكاء الاصطناعي", features: ["كشف التزوير", "تحليل ذكي", "تقرير شامل", "ضمان الصحة"] },
    { icon: Search, title: "البحث المتقدم", description: "أمكانية البحث عن الأراضي والعقارات في مختلف مديريات محافظة تعز ومعرفة حالتها وتفاصيلها بكل سهولة", features: ["بحث سريع", "فلترة متقدمة", "نتائج دقيقة", "خرائط تفاعلية"] },
    { icon: Users, title: "الاستشارات القانونية", description: "استشارات من محامين مختصين في القانون العقاري", features: ["خبراء متخصصون", "استشارة فورية", "حلول قانونية", "متابعة شاملة"] },
    { icon: Bot, title: "المساعد الذكي", description: "ذكاء اصطناعي متخصص للإجابة على جميع استفساراتك العقارية", features: ["متاح 24/7", "إجابات فورية", "معلومات دقيقة", "دعم باللغة العربية"] },
    { icon: MapPin, title: "الخرائط التفاعلية", description: "عرض العقارات على خرائط تفاعلية مع جميع التفاصيل", features: ["خرائط دقيقة", "معلومات شاملة", "واجهة سهلة", "تحديث مستمر"] }
  ];

  // بيانات الإحصائيات
  const stats = [
    { number: "+1000", label: "عقار موثق" },
    { number: "99.9%", label: "نسبة الأمان" },
    { number: "24/7", label: "دعم مستمر" },
    { number: "+500", label: "عميل راضي" }
  ];

  // بيانات المحاميين والمستشارين
  const cardsData = [
    { image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200', name: 'خالد عبدالرحمن', handle: 'محامي عقارات', date: 'خبرة15 سنه في قضايا العقارات والاراضي' },
    { image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200', name: 'أحمد علي', handle: 'محامي عقارات', date: 'متخصص في قضايا الميراث العقاري والتوثيق' },
    { image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60', name: 'محمد هائل', handle: 'محامي عقارات', date: 'خبرة في المنازعات العقارية والتحكيم' },
    { image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60', name: 'عبدالله', handle: 'محامي عقارات', date: 'خبرة في المنازعات العقارية والتحكيم' }
  ];

  // بيانات FAQ 
  const faqs = [
    { question: "كيف يمكنني توثيق وثائقي العقارية؟", answer: "يمكنك توثيق وثائقك العقارية من خلال انشاء حساب في المنصة؛ ثم رفع الوثائق عبر صفحة الوثائق بعد التحقق من هويتك. يمكنك اختيار رفع صور الوثائق او ادخال البيانات فقط حسب تفضيلك." },
    { question: "هل وثائقي امنة على المنصة؟", answer: "نعم. نستخدم تقنيات تشفير متقدمة وتقنية بلوك تشين لضمان أمان وخصوصية الوثائق، بحيث لا يمكن لأي طرف ثالث رؤيتها أو تعديلها. كما نوفر نظام مصادقة متعدد العوامل وسجل نشاط كامل لحسابك." },
    { question: "كيف يمكنني الحصول على استشارة قانونية؟", answer: "يمكنك طلب استشارة قانونية من خلال صفحة الاستشارات في المنصة، حيث سيتم توجيهك إلى محامٍ مختص أو تقديم إجابة آلية على استفسارك." },
    { question: "هل يمكنني البحث عن عقار معين؟", answer: "نعم، يمكنك البحث عن العقارات في مختلف محافظات اليمن من خلال صفحة العقارات باستخدام معايير مختلفة مثل الموقع والمساحة والسعر وغيرها." }
  ];

  const [openIndex, setOpenIndex] = React.useState(null);

  // مكون Card واحد للمحاميين
  const ConsultationCard = ({ card }) => (
    <div className="p-4 rounded-lg mx-4 shadow hover:shadow-lg transition-all duration-200 w-72 shrink-0 bg-white/80 backdrop-blur-md">
      <div className="flex gap-2 items-center">
        <img className="w-12 h-12 rounded-full" src={card.image} alt={card.name} />
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <p className="font-semibold">{card.name}</p>
            <svg className="mt-0.5 w-3 h-3" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59 3 3 0 0 1-.239.297c-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56m4.07 3.998a.488.488 0 0 0-.691-.69l-2.91 2.91-.958-.957a.488.488 0 0 0-.69.69l1.302 1.302c.19.191.5.191.69 0z" fill="#2196F3"/>
            </svg>
          </div>
          <span className="text-xs text-gray-500">{card.handle}</span>
        </div>
      </div>
      <p className="text-sm pt-4 text-gray-800">{card.date}</p>
    </div>
  );

  return (
    <div>
      {/* Hero */}
      <div id="home" className="relative flex flex-col items-center justify-center p-10 text-white bg-no-repeat bg-cover bg-center h-screen" style={{ backgroundImage:`url(${farmland})` }}>
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative z-10 text-center">
          <h2 className="text-[#F5821F] text-8xl mb-3 font-bold" style={{ WebkitTextStroke: "2px #112738", textStroke: "2px #112738" }}>منــصة وثــق</h2>
          <p className="text-lg md:text-3xl text-white max-w-2xl mx-auto mt-7">
            أول منصة في اليمن تستخدم تقنية البلوك تشين لتوثيق الاراضي و العقارات وضمان الأمان والشفافية التامة
          </p>
          <p className="mt-8 text-5xl">حقـــــــــــــــــك محفــــــــــــــوظ....امـــــــــانك مــــــــوثـــــــوق</p>
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Button className="bg-[#112738] text-white rounded-lg px-6 py-3 hover:bg-[#0f2e47] transition-colors">تعــرف عليـــنا</Button>
          <Button className="flex items-center gap-2 border border-white text-white rounded-lg px-6 py-3 hover:bg-[#112738] hover:text-white transition-colors"><Search size={18} /> البحــث عـن عقــار</Button>
        </div>
      </div>

      {/* Services */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">خدماتنا المتميزة</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">نقدم مجموعة شاملة من الخدمات المتطورة لضمان أمان وموثوقية معاملاتك العقارية</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <CardHeader className="text-center pb-4 relative">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center relative">
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="40" cy="40" r="40" fill="url(#grad1)" />
                        <defs>
                          <linearGradient id="grad1" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#112738" />
                            <stop offset="100%" stopColor="#112738" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <Icon className="w-10 h-10 text-[#F5821F] relative z-10" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-[#F5821F] transition-colors">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-center">{service.description}</CardDescription>
                    <div className="space-y-2">
                      {service.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center justify-end gap-2">
                          <span className="text-base md:text-lg text-gray-900">{feature}</span>
                          <div className="w-2 h-2 bg-[#112738] rounded-full"></div>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full text-center bg-[#112738] text-white hover:bg-gray-800 p-3 border font-bold transition-colors">تعرف على المزيد</Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#112738] py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/20 backdrop-blur-md rounded-xl shadow-md p-6 flex flex-col items-center justify-center transition-transform hover:-translate-y-1 hover:shadow-xl">
                <div className="text-4xl font-bold text-white">{stat.number}</div>
                <div className="text-lg font-semibold text-[#F5821F] mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ConsultationSection */}
      <section id="consultation" className="py-16 bg-gray-50">
        <h2 className="text-3xl md:text-4xl text-center font-bold text-gray-900 mb-12">المـحـــامـيـن والمسـتـشـاريــن</h2>
        {[0, 1].map((rowIndex) => (
          <div key={rowIndex} className="overflow-hidden relative mb-8">
            <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-gray-50 to-transparent" />
            <div className="absolute right-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-l from-gray-50 to-transparent" />
            <div className={`flex animate-marquee ${rowIndex === 1 ? "animate-marquee-reverse" : ""}`}>
              {[...cardsData, ...cardsData].map((card, idx) => (
                <ConsultationCard key={`${rowIndex}-${idx}`} card={card} />
              ))}
            </div>
          </div>
        ))}
        <div className="w-full flex justify-center mt-10">
          <Button variant="special">عرض جميع المحامين والمستشارين</Button>
        </div>
      </section>

      {/* FAQSection */}
      <section id="faq" className="max-w-6xl mx-auto px-4 md:px-0 py-12">
        <div className="flex flex-col md:flex-row items-start gap-8">
          <div className="md:w-1/2">
      <img
        src={land2} 
        alt="FAQ illustration"
        className="w-full h-auto rounded-xl"
      />
    </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold mt-2 mb-4">الاسـئـلـة الشـائـعة</h2>
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-slate-200 py-4 cursor-pointer" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-medium">{faq.question}</h3>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${openIndex === index ? "rotate-180" : ""} transition-all duration-500 ease-in-out`}>
                    <path d="m4.5 7.2 3.793 3.793a1 1 0 0 0 1.414 0L13.5 7.2" stroke="#1D293D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="overflow-hidden transition-all duration-500" style={{ maxHeight: openIndex === index ? "500px" : "0px" }}>
                  <p className="text-sm text-slate-500 pt-4">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
