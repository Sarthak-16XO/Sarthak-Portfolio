import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "GenioHub",
    description: "AI web application leveraging various AI services under one platform. Features chatbot, article summarization, image generation, and code generation.",
    tags: ["React", "Node.js", "Clerk", "OpenAI API"],
    links: { demo: "#", github: "#" }
  },
  {
    title: "CarHub",
    description: "Web-based platform for searching, booking, and managing car rentals. Provides a convenient solution for transportation needs.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: { demo: "#", github: "#" }
  },
  {
    title: "Matrimonial Platform",
    description: "Full-featured matrimonial website helping users create ads and find matches based on caste, religion, and city.",
    tags: ["React", "Firebase", "Real-time DB"],
    links: { demo: "#", github: "#" }
  }
];

export default function Projects() {
  return (
    <section className="py-20 bg-secondary/20" id="projects">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="bg-card border-white/5 h-full flex flex-col hover:border-primary/50 transition-all duration-300 group">
                <CardHeader>
                  <CardTitle className="text-xl font-heading group-hover:text-primary transition-colors">{project.title}</CardTitle>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="border-white/10 text-xs font-normal">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardContent>
                <CardFooter className="gap-4 pt-4 border-t border-white/5">
                  <Button variant="ghost" size="sm" className="gap-2 hover:text-primary p-0" asChild>
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      <Github size={18} /> Code
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:text-primary p-0" asChild>
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
