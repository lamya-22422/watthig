import React from 'react';
import logo from "../image/watthig.png";
import { Home, Users, FileText, Menu, X } from "lucide-react";

const Navbar = () => {
    const navLinks = [
        {
            name: 'العقارات',
            submenu: [
                { name: 'البحث عن عقار', path: '/SearchProperty' },
                { name: 'جميع العقارات', path: '/all-properties' },
                { name: 'عقار للبيع', path: '/for-sale' },
                { name: 'عقارات للإيجار', path: '/for-rent' },
            ],
            icon: <Users size={18} />
        },
        {
            name: 'الوثائق',
            submenu: [
                { name: 'رفع وثائق', path: '/upload-documents' },
                { name: 'وثائقي', path: '/my-documents' },
                { name: 'التحقق من وثيقة', path: '/verify-document' },
            ],
            icon: <FileText size={18} />
        },
        {
            name: 'الاستشارات القانونية',
            path: '/consultations',
            icon: <Users size={18} />
        }
    ];

    const [isScrolled, setIsScrolled] = React.useState(false);
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav 
            className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 py-4 md:py-6`}
            style={{ backgroundColor: "#112738" }}
        >
            {/* Logo */}
            <a href="/">
                <img src={logo} alt="logo" className="h-10 w-20" />
            </a>

            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-6 flex-row-reverse text-white">
                <li>
                    <a
                        href="/Hero"
                        className="flex items-center gap-2 px-5 py-2 text-white font-bold rounded-full shadow transition"
                        style={{ backgroundColor: "#112738", border: "1px solid #fff" }}
                    >
                        <Home size={18} />
                        الرئيسية
                    </a>
                </li>

                {navLinks.map((link, i) => (
                    <li key={i} className="relative group flex items-center gap-1">
                        {link.icon}
                        {link.submenu ? (
                            <>
                                <button className="hover:opacity-80 transition flex items-center gap-1">
                                    {link.name} ▼
                                </button>
                                <ul className="absolute top-full right-0 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all mt-2 w-48 text-gray-800">
                                    {link.submenu.map((item, idx) => (
                                        <li key={idx}>
                                            <a href={item.path} className="block px-4 py-2 hover:bg-gray-100">{item.name}</a>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        ) : (
                            <a href={link.path} className="hover:opacity-80 transition">{link.name}</a>
                        )}
                    </li>
                ))}
            </ul>

            {/* Desktop Right Buttons */}
            <div className="hidden md:flex items-center gap-3">
                <button 
                    className="px-6 py-2 rounded-full text-white transition-all duration-500"
                    style={{ backgroundColor: "#112738", border: "1px solid #fff" }}
                >
                    إنشاء حساب
                </button>
                <button className="px-6 py-2 rounded-full bg-[#F5821F] text-white transition-all duration-500">
                    تسجيل الدخول
                </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden z-50 text-white">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 w-full shadow-lg md:hidden flex flex-col items-start p-4 gap-3 text-white z-40"
                     style={{ backgroundColor: "#112738" }}
                >
                    <a href="/Hero" 
                       className="flex items-center gap-2 px-5 py-2 font-bold rounded-full shadow transition"
                       style={{ backgroundColor: "#112738", border: "1px solid #fff" }}
                    >
                        <Home size={18} /> الرئيسية
                    </a>
                    {navLinks.map((link, i) => (
                        <div key={i} className="flex flex-col w-full">
                            {link.submenu ? (
                                <>
                                    <p className="font-semibold py-2">{link.name}</p>
                                    {link.submenu.map((item, idx) => (
                                        <a key={idx} href={item.path} className="block px-4 py-2 hover:bg-gray-700 w-full">{item.name}</a>
                                    ))}
                                </>
                            ) : (
                                <a href={link.path} className="hover:opacity-80 transition py-2">{link.name}</a>
                            )}
                        </div>
                    ))}
                    <button 
                        className="px-6 py-2 rounded-full text-white font-bold w-full transition"
                        style={{ backgroundColor: "#112738", border: "1px solid #fff" }}
                    >
                        إنشاء حساب
                    </button>
                    <button className="px-6 py-2 rounded-full bg-[#F5821F] text-white font-bold w-full hover:bg-gray-800">تسجيل الدخول</button>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
