import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 surface-sunken" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      <div className="relative container mx-auto px-6 pt-32 pb-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium text-primary">Series A+ · Backed by Lightspeed, Accel & Infoedge</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight text-foreground max-w-4xl mx-auto text-balance"
        >
          Build the future of{" "}
          <span className="gradient-text">savings</span>{" "}
          in India
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          We're building India's most trusted financial platform for 30 crore+ self-employed individuals. 
          Join a team of IIT/IIM founders shipping at breakneck speed.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#roles"
            className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-all glow-primary"
          >
            View Open Roles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="mailto:careers@bachatt.app"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-secondary transition-colors"
          >
            Write to Us
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-10 w-full max-w-3xl mx-auto"
        >
          <div className="hero-stats-bar grid grid-cols-2 md:grid-cols-4 rounded-2xl border border-border/30 bg-card/30 backdrop-blur-xl overflow-hidden">
            {[
              { label: "Stage", value: "Series A+", sub: "Lightspeed · Accel · Infoedge" },
              { label: "Users targeted", value: "30 Cr+", sub: "Self-employed Indians" },
              { label: "Location", value: "Gurgaon", sub: "In-person, Delhi NCR" },
              { label: "Core values", value: "Rigor &", sub: "Trust · Speed · Impact" },
            ].map((stat, i) => (
              <div
                key={i}
                className={`p-5 text-center ${
                  i < 3 ? "border-r border-border/20" : ""
                } ${i < 2 ? "border-b md:border-b-0 border-border/20" : ""}`}
              >
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-1.5">{stat.label}</p>
                <p className="text-base font-bold text-foreground">{stat.value}</p>
                <p className="text-[11px] text-muted-foreground/70 mt-0.5">{stat.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

