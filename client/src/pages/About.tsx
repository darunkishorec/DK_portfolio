import { motion } from "framer-motion";
import SectionCard from "@/components/SectionCard";
import { Badge } from "@/components/ui/badge";

export default function About() {
  const skills = [
    "Java", "JavaScript", "MongoDB", "SQL", "Docker",
    "Git & GitHub", "n8n", "Raspberry Pi", "Python"
  ];

  const stats = [
    { value: "5+", label: "Projects" },
    { value: "Final Year", label: "Student" },
    { value: "B.Tech IT", label: "2022-2026" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            About Me
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate about creating digital experiences that combine beautiful design with powerful functionality
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="/Darun.jpg"
                alt="Darun Kishore C - Professional headshot"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-2xl"></div>
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a final-year Information Technology student and a Java developer focused on building practical and functional applications. I enjoy backend development, API fundamentals, and creating real-world projects that strengthen my technical foundation.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                My current focus areas include:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                <li><strong>Core Java & OOP</strong></li>
                <li><strong>Basic REST API concepts</strong></li>
                <li><strong>MongoDB & backend fundamentals</strong></li>
                <li><strong>Automation workflows using n8n</strong></li>
                <li><strong>Raspberry Pi experiments</strong></li>
                <li><strong>Creative side projects like mini desktop robots</strong></li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                I'm continuously learning and improving my skills to build better and more scalable applications.
              </p>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Core Technologies</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                  >
                    <Badge
                      variant={index % 2 === 0 ? "default" : "secondary"}
                      className="w-full justify-center py-2"
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-border"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                    className="text-2xl font-bold text-primary"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
