import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Shield, Users, TrendingUp, Target, Heart } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Massive TAM",
    description: "India's 30Cr+ self-employed earn daily but face huge cash flow gaps. We're the first to solve this at scale.",
  },
  {
    icon: Zap,
    title: "0 → 1 Energy",
    description: "We're early-stage with Series A+ backing. Every line of code ships to production. Every decision matters.",
  },
  {
    icon: Shield,
    title: "World-Class Founders",
    description: "IIT + IIM alumni, ex-BCG partners, ex-unicorn leaders. Learn from operators who've built and scaled before.",
  },
  {
    icon: TrendingUp,
    title: "Rocket-Ship Growth",
    description: "Backed by Lightspeed, Accel & Infoedge. We're not just growing — we're compounding.",
  },
  {
    icon: Users,
    title: "Real Impact",
    description: "Every feature you build directly improves the financial lives of millions of Indians who need it most.",
  },
  {
    icon: Heart,
    title: "No BS Culture",
    description: "Flat hierarchy, radical transparency. Product roadmaps and metrics are open to every single team member.",
  },
];

const WhyBachattSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Why Bachatt</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Not another fintech.{" "}
            <span className="gradient-text">The fintech.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            We're building the financial backbone for Bharat's self-employed — and we need the best people to do it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-6 rounded-2xl border border-border/60 bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyBachattSection;
