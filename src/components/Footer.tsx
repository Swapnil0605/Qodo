import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FooterDotBand } from "@/components/FooterDotBand";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="container pt-16 pb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4 bg-white px-3 py-2 rounded-lg w-fit">
              <img
                src="/images/Qodo%20Colourful%20Education%20Logo.png"
                alt="Qodo"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Empowering preschools, schools, and colleges with intelligent
              education management solutions.
            </p>
            <div className="pt-2 border-t border-gray-800">
              <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
                QODO IS
              </p>
              <p className="text-sm text-gray-300 mt-1">
                An education-management platform by{" "}
                <span className="font-semibold text-white">
                  Qiro Tech Innovation Pvt. Ltd.
                </span>
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white text-lg">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white text-lg">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#fd1a20] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <a
                    href="mailto:hello@qodo.com"
                    className="text-white hover:text-[#fd1a20] transition-colors"
                  >
                    hello@qodo.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#fd1a20] flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <p className="text-xs text-gray-500">Mobile Number</p>
                  <a
                    href="tel:+919860507744"
                    className="text-white hover:text-[#fd1a20] transition-colors"
                  >
                    +91 9860507744
                  </a>
                  <a
                    href="tel:+919113882782"
                    className="text-white hover:text-[#fd1a20] transition-colors"
                  >
                    +91 9113882782
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white text-lg">Address</h4>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="h-5 w-5 text-[#fd1a20] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500 mb-1">
                  Qiro Tech Innovation Pvt. Ltd.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Office No. 602, Vantage Capital,
                  <br />
                  near Laxmi Chowk Road, Phase 1,
                  <br />
                  Hinjawadi, Pune, Maharashtra - 411057
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FooterDotBand />

      <div className="border-t border-gray-800 py-7">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400 text-center md:text-left">
              © 2026 QIRO TECH INNOVATION PVT. LTD. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
