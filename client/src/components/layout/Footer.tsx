import { SiGithub, SiLinkedin, SiGmail } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="py-8 bg-background border-t border-white/5">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sarthak Shirsat. All rights reserved.
        </p>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <SiGithub size={20} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <SiLinkedin size={20} />
          </a>
          <a href="mailto:sarthakxo16@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
            <SiGmail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
