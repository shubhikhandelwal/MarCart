import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer className="bg-[#0f0e15] text-white w-screen overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 py-6 text-center">
        <p className="text-sm leading-relaxed">
          2025 © <span className="font-bold">Marvel Cart</span> | <span className="font-bold">JECRC</span> — Developed & Maintained by <span className="font-bold">Marvel Cart, JECRC Foundation</span>.
        </p>

        <div className="flex justify-center gap-4 mt-3">
          <Link to="https://www.instagram.com/marvelcart.jecrc?igsh=bm5obHUzd3l4bnFu"
            className="text-gray-400 hover:text-red-500 text-xl transition-transform transform hover:scale-110"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </Link>
          <Link to="https://www.linkedin.com/company/marvel-cart/"
            className="text-gray-400 hover:text-red-500 text-xl transition-transform transform hover:scale-110"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
