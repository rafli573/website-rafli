import { motion } from "framer-motion";
import { FaGraduationCap, FaUniversity, FaAward, FaCertificate } from "react-icons/fa";

const Education = () => {
  const educationData = [
    {
      icon: FaUniversity,
      degree: "Vocational high school",
      institution: "SMK N 1 SAPURAN",
      period: "2018 - 2020",
      description: "Motorcycle engineering department.",
      achievements: ["GPA: 80"],
    },
    {
      icon: FaGraduationCap,
      degree: "College school",
      institution: "UNIVERSITAS PGRI YOGYAKARTA",
      period: "2020 - 2025",
      description: "Informatics Engineering.",
      achievements: ["GPA : 3.52", "Thesis title: IoT-based monitoring system for potable water."],
    },
  ];

  const certifications = [
    {
      title: "Full Stack Web Development",
      issuer: "Udemy",
      year: "2023",
      icon: FaCertificate,
    },
    {
      title: "React Advanced Patterns",
      issuer: "Frontend Masters",
      year: "2023",
      icon: FaCertificate,
    },
    {
      title: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      year: "2022",
      icon: FaAward,
    },
    {
      title: "JavaScript Algorithms",
      issuer: "freeCodeCamp",
      year: "2022",
      icon: FaCertificate,
    },
  ];

  return (
    <section id="education" className="min-h-screen py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">My educational background and continuous learning journey</p>
        </motion.div>

        <div className="max-w-4xl mx-auto mb-20">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline line */}
              {index !== educationData.length - 1 && <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-transparent hidden md:block"></div>}

              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Icon */}
                <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <edu.icon className="text-white text-2xl" />
                  </div>
                </motion.div>

                {/* Content Card */}
                <motion.div whileHover={{ scale: 1.02 }} className="flex-1 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300 shadow-xl">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                      <p className="text-purple-400 font-semibold">{edu.institution}</p>
                    </div>
                    <span className="inline-block px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-semibold mt-2 md:mt-0">{edu.period}</span>
                  </div>

                  <p className="text-gray-400 mb-4 leading-relaxed">{edu.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {edu.achievements.map((achievement, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30"
                      >
                        {achievement}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Section */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mt-20">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Certifications & <span className="text-purple-400">Achievements</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300 text-center group"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4 group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-shadow duration-300"
                >
                  <cert.icon className="text-white text-2xl" />
                </motion.div>

                <h4 className="text-white font-bold mb-2 group-hover:text-purple-400 transition-colors">{cert.title}</h4>
                <p className="text-gray-400 text-sm mb-1">{cert.issuer}</p>
                <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-semibold">{cert.year}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
