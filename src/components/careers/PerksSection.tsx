import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Laptop, Plane, GraduationCap, HeartPulse, Coffee, Rocket, BadgeIndianRupee, Clock } from "lucide-react";

const perks = [
  { icon: BadgeIndianRupee, title: "Competitive Equity", desc: "Meaningful ESOP grants — you're building this with us." },
  { icon: Laptop, title: "Best-in-Class Setup", desc: "MacBook, standing desk, and all the tools you need from day one." },
  { icon: HeartPulse, title: "Health Insurance", desc: "Comprehensive health coverage for you and your family." },
  { icon: GraduationCap, title: "Learning Budget", desc: "Annual stipend for courses, conferences, and books." },
  { icon: Plane, title: "Team Offsites", desc: "Quarterly offsites that actually feel like vacations." },
  { icon: Coffee, title: "Unlimited Chai & Snacks", desc: "Fuelling India's savings revolution, one cup at a time." },
  { icon: Clock, title: "Flexible Hours", desc: "Results matter, not when you start. Core hours, not clock-watching." },
  { icon: Rocket, title: "Rapid Growth Path", desc: "Early-stage means outsized responsibility and career velocity." },
];

const PerksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="perks" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Perks & Benefits</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight">
            We take care of{" "}
            <span className="gradient-text">our people.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {perks.map((perk, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group p-5 rounded-2xl border border-border/60 bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <perk.icon className="w-6 h-6 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-foreground text-sm mb-1">{perk.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{perk.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PerksSection;
