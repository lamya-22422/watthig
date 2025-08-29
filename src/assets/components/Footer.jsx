import React from "react";
import logo from "../image/watthig.png"; // نفس اللوجو المستخدم في النافبار
import { 
  Facebook, Twitter, Linkedin, Instagram, 
  MapPin, Phone, Mail 
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="text-white" style={{ backgroundColor: "#112738" }}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {/* Logo */}
              <img src={logo} alt="logo" className="h-30 w-30 object-contain" />
              <div>
                <h1 className="text-xl font-bold">وثق</h1>
                <p className="text-sm text-white/70">منصة توثيق العقارات</p>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              أول منصة يمنية متخصصة في توثيق العقارات والأراضي باستخدام تقنية البلوك تشين 
              لضمان الأمان والشفافية التامة في جميع المعاملات العقارية.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
<div className="space-y-4">
  <h3 className="text-lg font-semibold text-yellow-400">روابط سريعة</h3>
  <ul className="space-y-2 text-sm">
    <li>
      <a href="#home" className="text-white/80 hover:text-yellow-400 transition-colors">
        الرئيسية
      </a>
    </li>
    <li>
      <a href="#search" className="text-white/80 hover:text-yellow-400 transition-colors">
        البحث
      </a>
    </li>
    <li>
      <a href="#services" className="text-white/80 hover:text-yellow-400 transition-colors">
        الخدمات
      </a>
    </li>
    <li>
      <a href="#consultation" className="text-white/80 hover:text-yellow-400 transition-colors">
        الاستشارات
      </a>
    </li>
    <li>
      <a href="#about" className="text-white/80 hover:text-yellow-400 transition-colors">
        من نحن
      </a>
    </li>
    <li>
      <a href="#faq" className="text-white/80 hover:text-yellow-400 transition-colors">
        الأسئلة الشائعة
      </a>
    </li>
  </ul>
</div>


          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-green-400">خدماتنا</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-white/80 hover:text-green-400 transition-colors">توثيق العقارات</a></li>
              <li><a href="#" className="text-white/80 hover:text-green-400 transition-colors">التحقق من الوثائق</a></li>
              <li><a href="#" className="text-white/80 hover:text-green-400 transition-colors">البحث المتقدم</a></li>
              <li><a href="#" className="text-white/80 hover:text-green-400 transition-colors">الاستشارات القانونية</a></li>
              <li><a href="#" className="text-white/80 hover:text-green-400 transition-colors">المساعد الذكي</a></li>
              <li><a href="#" className="text-white/80 hover:text-green-400 transition-colors">الخرائط التفاعلية</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-blue-400">تواصل معنا</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-yellow-400" />
                <span className="text-white/80">تعــز، اليمن</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-green-400" />
                <span className="text-white/80" dir="ltr">+967 1 234 567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-white/80">info@watthiq.com</span>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-lg p-4 border border-white/20">
              <h4 className="font-semibold mb-2">ساعات العمل</h4>
              <div className="text-sm text-white/80 space-y-1">
                <div>السبت - الخميس: 8:00 ص - 6:00 م</div>
                <div>الجمعة: مغلق</div>
                <div className="text-green-400 font-medium mt-2">الدعم الفني: 24/7</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-white/60">
              © 2025 وثق. جميع الحقوق محفوظة.
            </div>

            <div className="text-sm text-white/60">
              تطوير وبرمجة فريق وقاد
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors">سياسة الخصوصية</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">شروط الاستخدام</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">سياسة الكوكيز</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
