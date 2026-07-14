import logo from "../assets/black7200.png";
import { FaFacebookF } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="py-10">
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Left - Logo */}
                <div className="flex-1 flex justify-start">
                    <img
                        src={logo}
                        alt="7200 Hair Studio"
                        className="h-20 w-auto object-contain"
                    />
                </div>

                {/* Center - Copyright */}
                <div className="flex-1 flex justify-center">
                    <p className="text-center text-base text-slate-400">
                        © 2025 7200 Hair Studio Salon &amp; Barber. Ozamiz City, Misamis Occidental.
                    </p>
                </div>

                {/* Right - Facebook */}
                <div className="flex-1 flex justify-end">
                    <a
                        href="https://www.facebook.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full border border-[#1877F2] flex items-center justify-center text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition duration-300"
                    >
                        <FaFacebookF size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;