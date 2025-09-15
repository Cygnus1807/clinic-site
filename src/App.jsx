"use client";

import { useState, useEffect } from 'react';

// Testimonial data
const testimonials = [
  {
    name: "A. Sharma",
    feedback: "Dr. Kaveeshwar's treatment has been life-changing. My chronic allergies are completely gone, and I feel more energetic than ever. Highly recommended!",
  },
  {
    name: "R. Patel",
    feedback: "I was skeptical about homeopathy, but the results for my child's recurring respiratory issues are incredible. The treatment is gentle and effective. Thank you!",
  },
  {
    name: "P. Singh",
    feedback: "The care and attention I received were outstanding. My skin problems have cleared up beautifully without any harsh side effects. A truly holistic approach.",
  },
];

const services = [
  { name: "Skin Problems", description: "Effective, natural remedies for acne, eczema, and psoriasis.", iconClass: "fa-solid fa-hand-dots" },
  { name: "Allergies", description: "Long-term relief from seasonal allergies and food intolerances.", iconClass: "fa-solid fa-allergies" },
  { name: "Respiratory Issues", description: "Non-invasive treatment for asthma, bronchitis, and chronic coughs.", iconClass: "fa-solid fa-lungs" },
  { name: "Child Health", description: "Gentle and safe treatments for common childhood ailments.", iconClass: "fa-solid fa-child" },
  { name: "Chronic Diseases", description: "Holistic care for long-standing conditions like arthritis and migraines.", iconClass: "fa-solid fa-kit-medical" },
];

const phoneNumber = "91XXXXXXXXXX";
const whatsAppLink = `https://wa.me/${phoneNumber}`;

const Home = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileCTAVisible, setIsMobileCTAVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Main Content */}
      <div className="bg-white text-gray-800 font-inter">
        {/* Header */}
        <header className={`p-4 md:p-6 shadow-sm bg-white fixed w-full z-50 ${isSticky ? 'backdrop-blur-sm' : ''}`}>
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl md:text-3xl font-bold text-emerald-600 font-playfair">Dr. Shilpa Kaveeshwar</h1>
            <nav className="hidden md:flex space-x-6 lg:space-x-8 text-gray-600 font-medium">
              <a href="#about" className="hover:text-emerald-500 transition-colors">About</a>
              <a href="#services" className="hover:text-emerald-500 transition-colors">Services</a>
              <a href="#testimonials" className="hover:text-emerald-500 transition-colors">Testimonials</a>
              <a href="#contact" className="hover:text-emerald-500 transition-colors">Contact</a>
            </nav>
            <div className="hidden md:flex space-x-4">
              <a href={`tel:+${phoneNumber}`} className="bg-emerald-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-emerald-700 transition-colors shadow-md">
                <i className="fa-solid fa-phone mr-2"></i>Call Now
              </a>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-white to-sky-50 py-20 md:py-32 flex items-center justify-center min-h-screen">
          <div className="container mx-auto px-4 md:px-8 text-center grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-emerald-800 font-playfair leading-tight mb-4">
                Dr. Shilpa Kaveeshwar’s <br /> Homeopathic Clinic
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8">
                Gentle Healing Through Homeopathy
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <a href={`tel:+${phoneNumber}`} className="flex-1 sm:flex-none text-center bg-emerald-600 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:bg-emerald-700 transition-transform transform hover:scale-105">
                  📞 Call Now
                </a>
                <a href={whatsAppLink} target="_blank" rel="noopener noreferrer" className="flex-1 sm:flex-none text-center bg-sky-200 text-emerald-800 font-semibold py-4 px-8 rounded-full shadow-lg hover:bg-sky-300 transition-transform transform hover:scale-105">
                  💬 Book via WhatsApp
                </a>
              </div>
            </div>
            <div className="flex justify-center md:justify-end mt-8 md:mt-0">
              <img
                src="https://placehold.co/500x500/E3F2FD/4CAF50?text=Dr.+Shilpa"
                alt="Dr. Shilpa Kaveeshwar, Homeopathic Doctor"
                width={500}
                height={500}
                className="rounded-full shadow-2xl border-4 border-white object-cover"
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-800 font-playfair mb-10">Meet Dr. Shilpa Kaveeshwar</h2>
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-4xl mx-auto">
              <p className="text-lg text-gray-700 leading-relaxed text-center">
                With over a decade of experience, Dr. Shilpa Kaveeshwar is a highly-respected and trusted homeopathic practitioner in Nashik. Her approach is rooted in providing gentle, personalized, and effective treatment to patients of all ages. Known for her warmth and compassionate care, she specializes in treating a wide range of conditions, focusing on the root cause of the ailment. Dr. Shilpa's dedication to holistic well-being has earned her a reputation for excellence in the community.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-800 font-playfair mb-10">Our Specialties</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-sky-50 rounded-3xl p-8 text-center shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl">
                  <div className="flex justify-center mb-4">
                    <i className={`${service.iconClass} text-4xl text-emerald-600`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-emerald-800 mb-2">{service.name}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-emerald-800 font-playfair mb-4">Why Homeopathy?</h3>
              <p className="text-gray-700">
                Homeopathy is a natural, safe, and holistic system of medicine that stimulates the body's self-healing abilities. It is non-toxic, non-addictive, and suitable for all age groups, including infants and pregnant women. By treating the individual as a whole, it addresses the underlying cause of disease, leading to lasting relief without side effects.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-800 font-playfair mb-10">What Our Patients Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white rounded-3xl p-8 shadow-xl">
                  <p className="italic text-gray-600 mb-4">"{testimonial.feedback}"</p>
                  <p className="font-semibold text-emerald-600">- {testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clinic Information Section */}
        <section id="contact" className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-800 font-playfair mb-10">Visit Us</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-sky-50 rounded-3xl shadow-xl p-8 md:p-12 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-4 text-emerald-600">
                  <i className="fa-solid fa-address-book text-2xl mr-2"></i>
                  <h3 className="text-2xl font-bold">Clinic Address</h3>
                </div>
                <p className="text-lg text-gray-700 mb-4">
                  Shop No. 2, Nivrutti Divine Building, Takli Road, Dwarka, Nashik, Maharashtra 422011
                </p>
                <div className="flex items-center justify-center lg:justify-start mb-4 text-emerald-600">
                  <i className="fa-solid fa-clock text-2xl mr-2"></i>
                  <h3 className="text-2xl font-bold">Opening Hours</h3>
                </div>
                <p className="text-lg text-gray-700">Mon–Sat, 10 AM – 7 PM</p>
              </div>
              <div className="rounded-3xl shadow-xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.524956891694!2d73.74381831491752!3d19.999694726581414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddec2720d44b59%3A0xc6a8220f4b360a0c!2sNivruti%20Divine%20Building!5e0!3m2!1sen!2sin!4v1628173439000!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  aria-label="Google Maps location of Dr. Shilpa Kaveeshwar’s Homeopathic Clinic"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-emerald-600 text-white text-center">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="text-4xl md:text-5xl font-bold font-playfair mb-6">Start Your Healing Journey Today</h2>
            <p className="text-lg mb-8">Schedule an appointment and take the first step towards gentle, effective, and lasting wellness.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href={`tel:+${phoneNumber}`} className="bg-white text-emerald-600 font-semibold py-4 px-8 rounded-full shadow-lg hover:bg-gray-100 transition-transform transform hover:scale-105">
                <i className="fa-solid fa-phone mr-2"></i>Call Now
              </a>
              <a href={whatsAppLink} target="_blank" rel="noopener noreferrer" className="bg-sky-200 text-emerald-800 font-semibold py-4 px-8 rounded-full shadow-lg hover:bg-sky-300 transition-transform transform hover:scale-105">
                <i className="fa-brands fa-whatsapp mr-2"></i>Book via WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-300 py-10">
          <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 font-playfair">Dr. Shilpa Kaveeshwar</h3>
              <p className="text-sm">Homeopathic Clinic</p>
              <p className="text-sm">Dwarka, Nashik, Maharashtra</p>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="hover:text-emerald-500 transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-emerald-500 transition-colors">Services</a></li>
                <li><a href="#testimonials" className="hover:text-emerald-500 transition-colors">Testimonials</a></li>
                <li><a href="#contact" className="hover:text-emerald-500 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-white mb-4">Contact Info</h4>
              <ul className="space-y-2">
                <li><a href={`tel:+${phoneNumber}`} className="hover:text-emerald-500 transition-colors"><i className="fa-solid fa-phone mr-2"></i>+91 XXXXXXXXXX</a></li>
                <li><a href={whatsAppLink} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition-colors"><i className="fa-brands fa-whatsapp mr-2"></i>WhatsApp</a></li>
                <li><a href="mailto:info@yourclinic.com" className="hover:text-emerald-500 transition-colors"><i className="fa-solid fa-envelope mr-2"></i>info@yourclinic.com</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
            Copyright © 2025 Dr. Shilpa Kaveeshwar’s Homeopathic Clinic. All rights reserved.
          </div>
        </footer>

        {/* Sticky Mobile CTA Bar */}
        {isMobileCTAVisible && (
          <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white shadow-xl border-t border-gray-200 z-50">
            <div className="flex items-center justify-between p-3 gap-2">
              <button
                onClick={() => setIsMobileCTAVisible(false)}
                className="p-2 text-gray-500 hover:text-gray-800 transition-colors"
                aria-label="Close mobile call-to-action bar"
              >
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
              <a href={`tel:+${phoneNumber}`} className="flex-1 text-center bg-emerald-600 text-white font-semibold py-3 rounded-full shadow-lg hover:bg-emerald-700 transition-colors">
                📞 Call
              </a>
              <a href={whatsAppLink} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-sky-200 text-emerald-800 font-semibold py-3 rounded-full shadow-lg hover:bg-sky-300 transition-colors">
                💬 WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
