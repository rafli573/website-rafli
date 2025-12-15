import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload } from "react-icons/fa";
import ProfileImage from "../assets/2 BIRU.jpg";

const About = () => {
  const [isDragging, setIsDragging] = useState(false);
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [15, -15]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-15, 15]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current || isDragging) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const personalInfo = [
    { icon: FaUser, label: "Name", value: "Rafli Lutful Hakim" },
    { icon: FaEnvelope, label: "Email", value: "raflilutfulhakim@gmail.com" },
    { icon: FaPhone, label: "Phone", value: "+62 8580 0282 749" },
    { icon: FaMapMarkerAlt, label: "Location", value: "Jawa Tengah, Indonesia" },
  ];

  const stats = [
    { number: "0", label: "Years Experience" },
    { number: "1", label: "Projects Completed" },
    { number: "0", label: "Happy Clients" },
    { number: "0", label: "Awards Won" },
  ];

  return (
    <section id="about" className="min-h-screen py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div
              ref={cardRef}
              drag
              dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
              dragElastic={0.1}
              dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={() => setIsDragging(false)}
              style={{
                rotateX: isDragging ? 0 : rotateX,
                rotateY: isDragging ? 0 : rotateY,
                transformStyle: "preserve-3d",
              }}
              whileHover={{ scale: 1.02 }}
              className="relative w-full max-w-sm cursor-grab active:cursor-grabbing"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-40"
                animate={{
                  opacity: [0.3, 0.5, 0.3],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-1 shadow-2xl border border-purple-500/30" style={{ transformStyle: "preserve-3d" }}>
                <div className="bg-gradient-to-br from-blue-600/90 to-purple-700/90 backdrop-blur-sm rounded-3xl p-6">
                  <motion.div
                    className="relative mb-4 rounded-2xl overflow-hidden border-4 border-white/20 shadow-xl"
                    style={{
                      transform: "translateZ(50px)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <img src={ProfileImage} alt="Profile" className="w-full aspect-[3/4] object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                    <motion.div
                      className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg"
                      animate={{
                        y: [0, -5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <span className="text-purple-600 font-bold text-sm">Available</span>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    style={{
                      transform: "translateZ(30px)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <h3 className="text-white text-2xl font-bold mb-1">Rafli Lutful Hakim</h3>
                    <p className="text-blue-200 text-sm mb-2">Informatics Engineering</p>

                    <div className="flex gap-4 mb-4">
                      <div className="text-center">
                        <p className="text-white font-bold text-lg">1+</p>
                        <p className="text-blue-200 text-xs">Projects</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white font-bold text-lg">0</p>
                        <p className="text-blue-200 text-xs">Years Exp</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="flex gap-2"
                    style={{
                      transform: "translateZ(20px)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <motion.button whileHover={{ scale: 1.05, translateZ: 10 }} whileTap={{ scale: 0.95 }} className="flex-1 bg-white text-purple-600 py-2 px-4 rounded-xl font-semibold text-sm shadow-lg">
                      Follow
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.05, translateZ: 10 }} whileTap={{ scale: 0.95 }} className="flex-1 bg-purple-800 text-white py-2 px-4 rounded-xl font-semibold text-sm border border-white/20 shadow-lg">
                      Message
                    </motion.button>
                  </motion.div>

                  <motion.p className="text-center text-blue-200 text-xs mt-3 opacity-60" animate={{ opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 2, repeat: Infinity }}>
                    Drag me around!
                  </motion.p>
                </div>
              </motion.div>

              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-30 blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full opacity-30 blur-xl"></div>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <h3 className="text-3xl font-bold text-white mb-4">
              I'm a <span className="text-purple-400">Rafli Lutful Hakim</span>
            </h3>

            <p className="text-gray-400 mb-6 leading-relaxed">"Technology is just a tool, positive and negative depending on who uses it."</p>

            <p className="text-gray-400 mb-8 leading-relaxed">
              I am a Fresh Graduate of S1 Informatics Engineering, able to work individually or collaborate with a team, work quickly, Up to Date on the development of Technology and Information.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {personalInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors duration-300"
                >
                  <div className="text-purple-400">
                    <info.icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{info.label}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a href="/CV_RAFLI LUTFUL HAKIM.pdf" download="CV_Rafli_Lutful_Hakim.pdf" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
              >
                <FaDownload size={18} />
                Download CV
              </motion.button>
            </a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl text-center border border-gray-700 hover:border-purple-500 transition-all duration-300"
            >
              <motion.h4
                className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                viewport={{ once: true }}
              >
                {stat.number}
              </motion.h4>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
