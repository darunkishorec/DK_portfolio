import type { Request, Response } from "express";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface AIRequest {
  messages: ChatMessage[];
  model?: string;
  stream?: boolean;
}

// Knowledge base about Darun Kishore C
const knowledgeBase = {
  name: "Darun Kishore C",
  title: "Java Developer | Backend Engineering | API Development",
  bio: "I'm a final-year Information Technology student and a Java developer focused on building practical and functional applications. I enjoy backend development, API fundamentals, and creating real-world projects that strengthen my technical foundation. My current focus areas include Core Java & OOP, Basic REST API concepts, MongoDB & backend fundamentals, automation workflows using n8n, Raspberry Pi experiments, and creative side projects like mini desktop robots.",
  skills: [
    "Java",
    "JavaScript",
    "MongoDB",
    "SQL",
    "Docker",
    "Git & GitHub",
    "n8n",
    "Raspberry Pi",
    "Python",
    "HTML & CSS",
    "REST API Fundamentals",
    "OOP Principles"
  ],
  projects: [
    {
      name: "E-Commerce Web App (Full-Stack)",
      description: "A full-featured store with login, product pages, cart, quantity updates, and admin dashboard.",
      tech: ["JavaScript", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/darunkishorec"
    },
    {
      name: "Java Banking Application",
      description: "A console/GUI application implementing real banking operations with registration, login, deposit, withdrawal, logs, exceptions, and basic validation.",
      tech: ["Java", "OOP", "File I/O"],
      github: "https://github.com/darunkishorec"
    },
    {
      name: "Raspberry Pi Mini-Cloud",
      description: "A 4x Raspberry Pi cluster acting as a mini AWS to power an Amazon Go-style store project. Focus on edge computing, distributed systems, and small-scale server architecture.",
      tech: ["Raspberry Pi", "Edge Computing", "Distributed Systems"],
      github: "https://github.com/darunkishorec"
    },
    {
      name: "Java To-Do List with MongoDB",
      description: "Desktop CRUD application connected to a local MongoDB instance.",
      tech: ["Java", "MongoDB", "CRUD Operations"],
      github: "https://github.com/darunkishorec"
    },
    {
      name: "Mini Desktop Robot (Monitor-Based)",
      description: "A cute digital companion robot inspired by EMO — built using a tiny monitor, animations, and voice-based reactions.",
      tech: ["Hardware Integration", "Animations", "Voice Recognition"],
      github: "https://github.com/darunkishorec"
    }
  ],
  social: {
    github: "https://github.com/darunkishorec",
    linkedin: "https://www.linkedin.com/in/darun-kishore/",
    instagram: "https://www.instagram.com/darunkishore.chandru?igsh=MWFvaHowM3Fxd3VpMg==",
    email: "darunkishorec@gmail.com"
  },
  interests: [
    "Java Development",
    "Backend Engineering",
    "REST API Fundamentals",
    "MongoDB & Database Design",
    "Automation Workflows",
    "Raspberry Pi Projects",
    "Hardware-Software Integration",
    "Creative Tech Prototypes"
  ],
  education: {
    degree: "B.Tech — Information Technology",
    period: "2022–2026",
    status: "Final Year Student"
  }
};

// Simple keyword matching and response generation
function generateResponse(userMessage: string): string {
  const message = userMessage.toLowerCase();
  
  // Greetings
  if (message.match(/\b(hi|hello|hey|greetings|howdy)\b/)) {
    return `Hello! I'm here to help you learn about ${knowledgeBase.name}, a ${knowledgeBase.title}. What would you like to know about him?`;
  }
  
  // Name questions
  if (message.match(/\b(who are you|what is your name|your name|name)\b/)) {
    return `I'm an AI assistant helping you learn about ${knowledgeBase.name}, a ${knowledgeBase.title}. ${knowledgeBase.name} is a final-year IT student focused on Java development and backend engineering. What would you like to know about him?`;
  }
  
  // About/Bio questions
  if (message.match(/\b(about|tell me about|who is|bio|background|introduce)\b/)) {
    return `${knowledgeBase.name} is a ${knowledgeBase.title}. ${knowledgeBase.bio}`;
  }
  
  // Skills questions
  if (message.match(/\b(skills|technologies|tech stack|what can you do|expertise|proficient)\b/)) {
    return `Darun's skills include: ${knowledgeBase.skills.join(", ")}. He specializes in Java development, backend engineering, and REST API fundamentals. His focus areas are Core Java & OOP, MongoDB, and building practical applications.`;
  }
  
  // Projects questions
  if (message.match(/\b(projects|portfolio|work|what have you built|applications|apps)\b/)) {
    const projectList = knowledgeBase.projects.map(p => 
      `• ${p.name}: ${p.description} (Built with ${p.tech.join(", ")})`
    ).join("\n");
    return `Here are some of my projects:\n\n${projectList}\n\nYou can check out my GitHub at ${knowledgeBase.social.github} for more details!`;
  }
  
  // Specific project questions
  for (const project of knowledgeBase.projects) {
    if (message.includes(project.name.toLowerCase())) {
      let response = `${project.name}: ${project.description}\n\nTechnologies used: ${project.tech.join(", ")}`;
      if (project.github) response += `\nGitHub: ${project.github}`;
      return response;
    }
  }
  
  // Contact/Social questions
  if (message.match(/\b(contact|social|github|linkedin|instagram|email|where can i find|links|reach out|get in touch)\b/)) {
    return `You can find Darun on:\n• GitHub: ${knowledgeBase.social.github}\n• LinkedIn: ${knowledgeBase.social.linkedin}\n• Instagram: ${knowledgeBase.social.instagram}\n• Email: ${knowledgeBase.social.email}\n\nHe's always open to freelance work, collaborations, or internship opportunities. Feel free to reach out!`;
  }
  
  // Experience/Experience level
  if (message.match(/\b(experience|years|how long|expertise level|background|student|education)\b/)) {
    return `Darun is a final-year Information Technology student (${knowledgeBase.education.period}). He's currently preparing to step into the industry with strong Java and backend skills. He's open for internships and entry-level roles. Darun has built multiple Java, backend, and automation projects for learning and professional preparation.`;
  }
  
  // Interests/Passions
  if (message.match(/\b(interests|passion|hobbies|what do you like|enjoy)\b/)) {
    return `Darun is passionate about ${knowledgeBase.interests.join(", ")}. He loves learning new technologies and continuously improving his skills to build better and more scalable applications.`;
  }
  
  // Services/What can you do
  if (message.match(/\b(services|what can you help|what do you offer|hire|work with|what does he do)\b/)) {
    return `Darun offers the following services:\n• Java Development - Console-based applications, utilities, and backend logic\n• API & Backend Fundamentals - REST API basics and server-side concepts\n• Project Development - Real-use applications like eCommerce modules and authentication systems\n• Automation Workflows - Simple workflow automations using n8n\n• Technical Experiments - Raspberry Pi setups and creative tech prototypes\n\nHe's open to freelance work, collaborations, or internship opportunities. Feel free to reach out!`;
  }
  
  // Default response
  const defaultResponses = [
    `${knowledgeBase.name} is a ${knowledgeBase.title}. He's a final-year IT student focused on Java development and backend engineering. I'd be happy to answer questions about his skills, projects, or experience. What would you like to know?`,
    `That's an interesting question! ${knowledgeBase.name} specializes in Java development, backend engineering, and REST API fundamentals. Could you rephrase your question? I can tell you about his projects, skills, background, or how to get in touch.`,
    `I'm here to help you learn about ${knowledgeBase.name}. You can ask me about his Java projects, backend engineering work, technical skills, education, or how to contact him. What would you like to know?`
  ];
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Main handler function
export const handler = async (req: Request, res: Response): Promise<void> => {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle preflight requests
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  // Only allow POST requests
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed. Use POST." });
    return;
  }

  try {
    const { messages, stream } = req.body as AIRequest;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "Messages array is required" });
      return;
    }

    // Get the last user message
    const lastUserMessage = messages.filter(m => m.role === "user").pop();
    if (!lastUserMessage) {
      res.status(400).json({ error: "No user message found" });
      return;
    }

    // Generate response
    const responseContent = generateResponse(lastUserMessage.content);

    if (stream) {
      // Simulate streaming by sending chunks
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("Transfer-Encoding", "chunked");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      // Simulate streaming by breaking response into chunks
      const words = responseContent.split(" ");
      for (let i = 0; i < words.length; i++) {
        const chunk = (i === 0 ? "" : " ") + words[i];
        const data = JSON.stringify({ content: chunk });
        res.write(`data: ${data}\n\n`);
        // Small delay to simulate streaming
        await new Promise(resolve => setTimeout(resolve, 30));
      }
      res.write("data: [DONE]\n\n");
      res.end();
    } else {
      // Non-streaming response
      res.json({
        content: responseContent,
        model: "dummy-ai-v1",
        usage: {
          prompt_tokens: lastUserMessage.content.length,
          completion_tokens: responseContent.length,
          total_tokens: lastUserMessage.content.length + responseContent.length
        }
      });
    }
  } catch (error) {
    console.error("Dummy AI Error:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error instanceof Error ? error.message : "An unexpected error occurred"
    });
  }
};

// Export for compatibility
export default handler;

