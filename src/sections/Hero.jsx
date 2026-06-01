import { Button } from "@/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Twitter,
  Facebook,
  Download,
  Instagram,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { useState } from "react";

const skills = [
  "React",
  "Express",
  "Node.js",
  "JavaScript",
  "MongoDB",
  "SqlServer",
  "MySql",
  "JWT",
  "Docker",
  "Bootstrap",
  "Vercel",
  "Tailwind CSS",
  "Git",
  "GitHub Actions",
];

const socialLinks = [
  { icon: Github, href: "https://github.com/eng-yazandoha" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/yazan-abu-doha-808437212/" },
  { icon: Twitter, href: "https://x.com/PS_FCB2" },
  { icon: Facebook, href: "https://www.facebook.com/yazan.abu.doha" },
  { icon: Instagram, href: "https://www.instagram.com/yazanabudoha/" },
];


export const Hero = () => {
const [isDownloading, setIsDownloading] = useState(false);

const handleDownloadCV = async () => {
  setIsDownloading(true);
  try {
    const response = await fetch("/cv.pdf"); // ضع ملف الـ CV الخاص بك في مجلد public
    if (!response.ok) throw new Error("File not found");
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Yazan_Abu_Doha_CV.pdf"; // اسم الملف عند التحميل
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Download failed:", error);
  } finally {
    setIsDownloading(false);
  }
};


  return (
    <section className="relative min-h-screen flex items-center overflow-hidden animate-fade-in">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* ============================================================
          CONTENT
          Layout:
            Desktop (lg):  [social] | [text+buttons] | [image]
            Mobile:         [image + social جنبها] فوق
                            [text+buttons]           تحت
      ============================================================ */}
      <div className="container mx-auto px-6 pt-25 pb-20 relative z-10">
                    {/* Available badge */}
            {/* <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 mb-7 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Engineer •
              </span>
            </div> */}
        {/* ── Top block: different structure per breakpoint ── */}
        <div className="flex flex-col lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center gap-12">
          {/* 
            ┌─────────────────────────────────────────────────────┐
            │  MOBILE ONLY: صورة + social icons جنبها            │
            │  (مخفي على desktop)                                  │
            └─────────────────────────────────────────────────────┘
          */}
          <div className="flex flex-row-reverse justify-center items-center gap-6 lg:hidden">
            {/* Profile Image - mobile */}
            <div className="relative flex-1 max-w-[260px]">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="imgpor2.jpg"
                  alt="Yazan Abu Doha"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />
                {/* Floating badges */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">4+</div>
                  <div className="text-xs text-muted-foreground">
                    Years Exp.
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* 
            ┌─────────────────────────────────────────────────────┐
            │  DESKTOP ONLY: Social Icons (عمود أقصى اليسار)      │
            │  (مخفي على mobile)                                   │
            └─────────────────────────────────────────────────────┘
          */}
          <div className="hidden lg:flex flex-col items-center gap-3 animate-fade-in animation-delay-400">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* 
            ┌─────────────────────────────────────────────────────┐
            │  MIDDLE: Name + Description + Buttons               │
            │  (نفسه على mobile وdesktop، بس الترتيب بيتغير)      │
            └─────────────────────────────────────────────────────┘
          */}
          <div className="space-y-8 animate-fade-in">


            {/* Headline */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 animate-fade-in animation-delay-100">
                <img
                  src="/like.png"
                  alt="Verified"
                  className="w-9 h-9 md:w-11 md:h-11 object-contain hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(42,199,40,0.5)]"
                />
                <h1 className="text-4xl md:text-6xl lg:text-6xl font-bold leading-tight">
                  Yazan{" "}
                  <span className="text-primary glow-text">Abu Doha</span>
                </h1>
              </div>

              <p className="text-md text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hi, I'm Yazan Abu Doha — a Software Engineer focused on
                building scalable, high-performance applications with clean
                architecture, seamless user experiences, and modern
                technologies.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex justify-center flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button 
                size="lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Contact Me <ArrowRight className="w-4 h-4" />
              </Button>

              <button
                onClick={handleDownloadCV}
                disabled={isDownloading}
                className="relative overflow-hidden rounded-full px-6 py-3 font-medium transition-all duration-300 inline-flex items-center gap-2 glass group"
              >
                {/* Border animated on hover */}
                <span className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/0 via-primary to-primary/0 animate-spin-slow" />
                </span>
                <span className="absolute inset-[2px] rounded-full bg-background/90" />
                
                <span className="relative z-10 flex items-center gap-2">
                  {isDownloading ? (
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  Download CV
                </span>
              </button>
            </div>
          </div>

          {/* 
            ┌─────────────────────────────────────────────────────┐
            │  DESKTOP ONLY: Profile Image (أقصى اليمين)          │
            │  (مخفي على mobile لأنه بيظهر فوق بالـ mobile block) │
            └─────────────────────────────────────────────────────┘
          */}
          <div className="hidden lg:block relative animate-fade-in animation-delay-300">
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="imgpor2.jpg"
                  alt="Yazan Abu Doha"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />
                {/* Floating badges */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">4+</div>
                  <div className="text-xs text-muted-foreground">
                    Years Exp.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>



        {/* ── Skills marquee (ما بتغير) ── */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>



      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
      
    </section>
  );
};
