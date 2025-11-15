import { motion } from "framer-motion";
import { Code, Coffee, Brain, Plug, Lightbulb, Check } from "lucide-react";
import SectionCard from "@/components/SectionCard";

export default function Services() {
  const services = [
    {
      icon: Code,
      title: "Java Development",
      description: "Build console-based applications, small utilities, and backend logic using Core Java and OOP principles.",
      features: [
        "Core Java & OOP Principles",
        "Console & GUI Applications",
        "Backend Logic Development",
        "Practical Utility Tools"
      ]
    },
    {
      icon: Plug,
      title: "API & Backend Fundamentals",
      description: "Work with REST API basics, server-side concepts, and data handling using Java and MongoDB.",
      features: [
        "REST API Fundamentals",
        "Server-Side Development",
        "MongoDB Integration",
        "Data Handling & Processing"
      ]
    },
    {
      icon: Coffee,
      title: "Project Development",
      description: "Develop real-use applications such as eCommerce modules, authentication systems, and task-based tools.",
      features: [
        "eCommerce Applications",
        "Authentication Systems",
        "Task Management Tools",
        "Real-World Projects"
      ]
    },
    {
      icon: Lightbulb,
      title: "Automation Workflows",
      description: "Create simple workflow automations and integrations using n8n to streamline tasks.",
      features: [
        "Workflow Automation",
        "n8n Integration",
        "Task Streamlining",
        "Process Optimization"
      ]
    },
    {
      icon: Brain,
      title: "Technical Experiments",
      description: "Explore Raspberry Pi setups, small hardware–software projects, and creative tech prototypes.",
      features: [
        "Raspberry Pi Projects",
        "Hardware-Software Integration",
        "Creative Tech Prototypes",
        "Experimental Development"
      ]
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
            What I Do
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions for your digital transformation needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <SectionCard key={service.title} delay={index * 0.1}>
              <div className="group">
                <motion.div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 ${
                    index % 2 === 0
                      ? "bg-gradient-to-r from-primary to-accent"
                      : "bg-gradient-to-r from-accent to-primary"
                  }`}
                  whileHover={{ rotate: 5 }}
                >
                  <service.icon className="h-6 w-6 text-white" />
                </motion.div>

                <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2 text-sm text-muted-foreground">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </SectionCard>
          ))}
        </div>
      </div>
    </div>
  );
}
