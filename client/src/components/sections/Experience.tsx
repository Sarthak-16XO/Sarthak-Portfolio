import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Briefcase } from "lucide-react";

const experience = [
  {
    title: "Software Developer",
    company: "Go India Advisors",
    location: "Mumbai, India",
    period: "April 2024 - Present",
    description: [
      "Spearheaded development of frontend pages and REST APIs for financial data.",
      "Created company's primary identity website from scratch.",
      "Integrated AI models for transcripts and financial insights.",
      "Engineered automated schedulers and web scrapers."
    ],
    skills: ["React", "Node.js", "REST APIs", "AI Integration"]
  },
  {
    title: "Frontend Developer Intern",
    company: "Sonnul LLC",
    location: "California, USA (Remote)",
    period: "March 2024 - Sept 2024",
    description: [
      "Contributed to Appnigma and AP Resources websites using React & MUI.",
      "Designed reusable components for consistent styling.",
      "Optimized performance and SEO scores to above 95.",
      "Managed product analytics using Google Analytics."
    ],
    skills: ["React", "Material UI", "SEO", "Analytics"]
  },
  {
    title: "Software Developer Intern",
    company: "Aitium Inc",
    location: "Texas, USA (Remote)",
    period: "June 2023 - Dec 2023",
    description: [
      "Redesigned answerwise website using NextJS.",
      "Developed npm packages for chatbot widgets.",
      "Integrated 8+ backend REST APIs.",
      "Improved loading time and code efficiency."
    ],
    skills: ["Next.js", "NPM Packages", "API Integration"]
  }
];

export default function Experience() {
  return (
    <section className="py-20 bg-background relative" id="experience">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experience.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="bg-card/50 border-white/5 overflow-hidden hover:border-primary/30 transition-all duration-300">
                <CardHeader className="pb-3">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-xl font-bold text-primary">{job.title}</CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground mt-1">
                        <Briefcase size={16} />
                        <span className="font-medium">{job.company}</span>
                        <span className="text-xs bg-secondary px-2 py-0.5 rounded-full">{job.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full w-fit">
                      <Calendar size={14} />
                      {job.period}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                    {job.description.map((desc, i) => (
                      <li key={i} className="text-sm leading-relaxed">{desc}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
