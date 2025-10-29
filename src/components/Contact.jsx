import { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Instagram, Twitter } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // ⚠️ GANTI NOMOR WHATSAPP ANDA DI SINI
  // Format: 628xxx (tanpa tanda + dan tanpa spasi)
  const whatsappNumber = "6285800282749"; // Contoh: "628123456789"

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi form tidak boleh kosong
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert("Please fill all fields!");
      return;
    }

    // Format pesan WhatsApp dengan encoding yang benar
    const message = `*Hi! I'm ${formData.name}*\n\n` + `📧 *Email:* ${formData.email}\n` + `📝 *Subject:* ${formData.subject}\n\n` + `*Message:*\n${formData.message}`;

    // Encode pesan untuk URL
    const encodedMessage = encodeURIComponent(message);

    // Buka WhatsApp di tab baru
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, "_blank");

    // Reset form setelah 1 detik
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "raflilutfulhakim@gmail.com",
      link: "mailto:raflilutfulhakim@gmail.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+62 8580 0282 749",
      link: "tel:+6285800282749",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Jawa Tengah, Indonesia",
      link: "#",
    },
  ];

  const socialLinks = [
    { icon: Github, url: "https://github.com", label: "GitHub", color: "hover:text-gray-400" },
    { icon: Linkedin, url: "https://linkedin.com", label: "LinkedIn", color: "hover:text-blue-400" },
    { icon: Instagram, url: "https://instagram.com", label: "Instagram", color: "hover:text-pink-400" },
    { icon: Twitter, url: "https://twitter.com", label: "Twitter", color: "hover:text-blue-300" },
  ];

  return (
    <section id="contact" className="min-h-screen py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-10 animate-pulse" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Have a project in mind? Let's work together to create something amazing!</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="animate-slideInLeft">
            <h3 className="text-2xl font-bold text-white mb-6">Let's talk about everything!</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">Don't hesitate to reach out! Whether you have a question, want to collaborate, or just want to say hi, I'd love to hear from you.</p>

            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => (
                <a
                  key={info.title}
                  href={info.link}
                  className="flex items-center gap-4 p-4 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 group hover:translate-x-2 animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-shadow">
                    <info.icon className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{info.title}</p>
                    <p className="text-white font-semibold">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="animate-fadeIn" style={{ animationDelay: "0.3s" }}>
              <h4 className="text-white font-semibold mb-4">Follow me on:</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 border border-gray-700 hover:border-purple-500 hover:scale-110 hover:rotate-6 animate-scaleIn`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="animate-slideInRight">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="animate-fadeIn" style={{ animationDelay: "0.1s" }}>
                  <label htmlFor="name" className="block text-white mb-2 font-semibold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all duration-300"
                    placeholder="full name"
                  />
                </div>

                <div className="animate-fadeIn" style={{ animationDelay: "0.2s" }}>
                  <label htmlFor="email" className="block text-white mb-2 font-semibold">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all duration-300"
                    placeholder="@gmail.com"
                  />
                </div>
              </div>

              <div className="animate-fadeIn" style={{ animationDelay: "0.3s" }}>
                <label htmlFor="subject" className="block text-white mb-2 font-semibold">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all duration-300"
                  placeholder="Project Discussion"
                />
              </div>

              <div className="animate-fadeIn" style={{ animationDelay: "0.4s" }}>
                <label htmlFor="message" className="block text-white mb-2 font-semibold">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all duration-300 resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <div className="animate-fadeIn" style={{ animationDelay: "0.5s" }}>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send via WhatsApp
                </button>
              </div>
            </form>

            {/* Info Box */}
            <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm text-center animate-fadeIn">💬 Message will be sent directly to WhatsApp</div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-gray-800 text-center animate-fadeIn" style={{ animationDelay: "0.6s" }}>
          <p className="text-gray-400">
            Made with <span className="text-red-500"></span> by <span className="text-purple-400 font-semibold">raflillh</span>
          </p>
          <p className="text-gray-600 text-sm mt-2">© 2025 All rights reserved.</p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.6s ease-out forwards;
        }

        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out forwards;
        }

        .animate-scaleIn {
          animation: scaleIn 0.4s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Contact;
