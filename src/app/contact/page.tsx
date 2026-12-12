"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    institutionType: "Preschool / Daycare",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        institutionType: "Preschool / Daycare",
        message: "",
      });
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="py-16 md:py-24 bg-gradient-to-br from-white via-blue-50/30 to-white">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-600">
              Have questions about Qodo for your preschool, school, or college?
              Reach out to our team for business enquiries and software details.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Contact Information
                </h2>
                <p className="text-gray-600">
                  Reach out to us through any of the following channels.
                  We&apos;re here to help!
                </p>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-red-50">
                    <Mail className="h-6 w-6 text-[#fd1a20]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Email</h3>
                  <a
                    href="mailto:hello@qodo.com"
                    className="text-gray-600 hover:text-[#fd1a20] transition-colors mt-1 block"
                  >
                    hello@qodo.com
                  </a>
                  <p className="text-sm text-gray-500 mt-1">
                    We&apos;ll respond within 24 hours
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-50">
                    <Phone className="h-6 w-6 text-[#0066FF]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Business Enquiry
                  </h3>
                  <div className="flex flex-col mt-1 text-gray-600">
                    <a
                      href="tel:+919860507744"
                      className="hover:text-[#0066FF] transition-colors"
                    >
                      +91 9860507744
                    </a>
                    <a
                      href="tel:+919113882782"
                      className="hover:text-[#0066FF] transition-colors"
                    >
                      +91 9113882782
                    </a>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Monday - Friday, 9 AM - 6 PM IST
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-green-50">
                    <MapPin className="h-6 w-6 text-[#44AA44]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Office</h3>
                  <p className="text-gray-600 mt-1 leading-relaxed">
                    Office No. 602, Vantage Capital,
                    <br />
                    near Laxmi Chowk Road, Phase 1,
                    <br />
                    Hinjawadi, Pune, Maharashtra - 411057
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  {["Facebook", "Twitter", "LinkedIn", "Instagram"].map(
                    (social) => (
                      <a
                        key={social}
                        href="#"
                        aria-label={social}
                        className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100 text-gray-600 hover:bg-[#fd1a20] hover:text-white transition-all"
                      >
                        <span className="text-xs font-semibold">
                          {social.charAt(0)}
                        </span>
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>

            <div>
              <Card className="p-8 border border-gray-100 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Send an Enquiry
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#fd1a20] focus:outline-none focus:ring-2 focus:ring-red-100 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#fd1a20] focus:outline-none focus:ring-2 focus:ring-red-100 transition-all"
                      required
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#fd1a20] focus:outline-none focus:ring-2 focus:ring-red-100 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Institution Type
                      </label>
                      <select
                        name="institutionType"
                        value={formData.institutionType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:border-[#fd1a20] focus:outline-none focus:ring-2 focus:ring-red-100 transition-all"
                      >
                        <option value="Preschool / Daycare">
                          Preschool / Daycare
                        </option>
                        <option value="K–12 School">K–12 School</option>
                        <option value="College / Institute">
                          College / Institute
                        </option>
                        <option value="Multi-Campus Group">
                          Multi-Campus Group
                        </option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your institution and requirements..."
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#fd1a20] focus:outline-none focus:ring-2 focus:ring-red-100 transition-all resize-none"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-[#fd1a20] hover:bg-[#E63333] text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="h-5 w-5" />
                    Send Enquiry
                  </Button>
                  {submitted && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-green-700 text-sm font-semibold">
                        ✓ Thank you! Our team will get back to you soon.
                      </p>
                    </div>
                  )}
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
