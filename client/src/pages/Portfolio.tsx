import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";

export default function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Web App (Full-Stack)",
      description: "A full-featured store with login, product pages, cart, quantity updates, and admin dashboard.",
      image: "/E-Com.png",
      technologies: ["JavaScript", "Node.js", "Express", "MongoDB"],
      features: ["User authentication", "Dynamic products", "Real checkout logic"],
      liveUrl: undefined,
      githubUrl: "https://github.com/darunkishorec"
    },
    {
      title: "Java Banking Application",
      description: "A console/GUI application implementing real banking operations.",
      image: "/java-banking-application.png",
      technologies: ["Java", "OOP", "File I/O"],
      features: ["Registration & login", "Deposit & withdrawal", "Transaction logs", "Exception handling"],
      liveUrl: undefined,
      githubUrl: "https://github.com/darunkishorec"
    },
    {
      title: "Raspberry Pi Mini-Cloud",
      description: "A 4x Raspberry Pi cluster acting as a mini AWS to power an Amazon Go-style store project.",
      image: "/raspberry-pi-mini-cloud.jpg",
      technologies: ["Raspberry Pi", "Edge Computing", "Distributed Systems"],
      features: ["Edge computing", "Distributed systems", "Small-scale server architecture"],
      liveUrl: undefined,
      githubUrl: "https://github.com/darunkishorec"
    },
    {
      title: "Java To-Do List with MongoDB",
      description: "Desktop CRUD application connected to a local MongoDB instance.",
      image: "/To-Do.png",
      technologies: ["Java", "MongoDB", "CRUD Operations"],
      features: ["Create, Read, Update, Delete", "MongoDB integration", "Desktop application"],
      liveUrl: undefined,
      githubUrl: "https://github.com/darunkishorec"
    },
    {
      title: "Mini Desktop Robot (Monitor-Based)",
      description: "A cute digital companion robot inspired by EMO — built using a tiny monitor, animations, and voice-based reactions.",
      image: "/emo-desktop-robot.png",
      technologies: ["Hardware Integration", "Animations", "Voice Recognition"],
      features: ["Digital companion", "Voice reactions", "Creative tech project"],
      liveUrl: undefined,
      githubUrl: "https://github.com/darunkishorec"
    },
    {
      title: "Weather App",
      description: "A simple weather information app displaying live temperature, humidity, and conditions using API data. A lightweight app that shows real-time weather using clean UI and API integration.",
      image: "/weather-app.png",
      technologies: ["JavaScript", "Fetch API", "HTML", "CSS"],
      features: ["Live temperature display", "Humidity information", "Weather conditions", "API integration"],
      liveUrl: undefined,
      githubUrl: "https://github.com/darunkishorec"
    }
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
            Featured Projects
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of innovative solutions and creative implementations
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              delay={index * 0.1}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
