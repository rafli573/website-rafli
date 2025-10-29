import { motion } from "framer-motion";
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaPython, FaGitAlt, FaFigma } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiExpress, SiTypescript } from "react-icons/si";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", level: 90, icon: FaReact, color: "from-cyan-400 to-blue-500" },
        { name: "JavaScript", level: 85, icon: FaJs, color: "from-yellow-400 to-orange-500" },
        { name: "TypeScript", level: 80, icon: SiTypescript, color: "from-blue-500 to-blue-700" },
        { name: "HTML5", level: 95, icon: FaHtml5, color: "from-orange-500 to-red-500" },
        { name: "CSS3", level: 90, icon: FaCss3Alt, color: "from-blue-400 to-blue-600" },
        { name: "Tailwind CSS", level: 88, icon: SiTailwindcss, color: "from-teal-400 to-cyan-500" },
      ],
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 82, icon: FaNodeJs, color: "from-green-500 to-green-700" },
        { name: "Express.js", level: 80, icon: SiExpress, color: "from-gray-600 to-gray-800" },
        { name: "MongoDB", level: 75, icon: SiMongodb, color: "from-green-400 to-green-600" },
        { name: "Python", level: 70, icon: FaPython, color: "from-blue-400 to-yellow-400" },
      ],
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", level: 85, icon: FaGitAlt, color: "from-orange-500 to-red-600" },
        { name: "Figma", level: 78, icon: FaFigma, color: "from-purple-500 to-pink-500" },
      ],
    },
  ];

  const softSkills = ["Problem Solving", "Team Collaboration", "Communication", "Time Management", "Creativity", "Adaptability"];

  return (
    <section id="skills" className="min-h-screen py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-10"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-10"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Technologies and tools I work with to bring ideas to life</p>
        </motion.div>

        <div className="space-y-12 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div key={category.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: categoryIndex * 0.1 }} viewport={{ once: true }}>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{category.title}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <motion.div whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.6 }} className={`text-3xl bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`}>
                          <skill.icon />
                        </motion.div>
                        <span className="text-white font-semibold">{skill.name}</span>
                      </div>
                      <span className="text-purple-400 font-bold">{skill.level}%</span>
                    </div>

                    <div className="relative h-3 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className={`absolute top-0 left-0 h-full bg-gradient-to-r ${skill.color} rounded-full`}
                      >
                        <motion.div
                          animate={{
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute top-0 right-0 w-20 h-full bg-white/30 blur-sm"
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Soft Skills</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-4 text-center group cursor-pointer"
              >
                <p className="text-white font-semibold group-hover:text-purple-300 transition-colors">{skill}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mt-16">
          <p className="text-gray-400 text-lg mb-6">Always learning and expanding my skill set</p>
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-block"
          >
            <div className="text-6xl">🚀</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
