import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const principles = [
  {
    num: "01",
    title: "Move with urgency, not chaos",
    description: "Speed is our edge, but we never sacrifice engineering discipline. We ship fast because we think clearly.",
  },
  {
    num: "02",
    title: "First-principles thinking",
    description: "\"Because everyone does it\" is banned here. We solve for the user, not the herd. Every assumption gets stress-tested.",
  },
  {
    num: "03",
    title: "Radical transparency",
    description: "Product roadmaps, company metrics, fundraising updates — open to every team member. No information asymmetry.",
  },
  {
    num: "04",
    title: "Own it end-to-end",
    description: "If you have an idea, you own it from day zero to production. No hand-offs, no waiting for permission.",
  },
];

const CultureSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="culture" className="py-24 md:py-32 relative surface-sunken">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">How We Ship</p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Built for{" "}
              <span className="gradient-text">velocity.</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-md leading-relaxed">
              We don't do hierarchies. We do impact. A small, elite team shipping category-defining products at startup speed.
            </p>

            {/* Terminal block */}
            <div className="mt-8 rounded-xl border border-border bg-card overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-primary/60" />
                <span className="ml-2 text-xs text-muted-foreground font-mono">terminal</span>
              </div>
              <div className="p-4 font-mono text-xs leading-loose">
                <p className="text-muted-foreground">
                  <span className="text-primary">$</span> bachatt init --future
                </p>
                <p className="text-muted-foreground mt-1">Initializing bold ideas…</p>
                <p className="text-primary mt-1">[SUCCESS] Rigor check passed.</p>
                <p className="text-primary">[SUCCESS] Ownership assigned.</p>
                <p className="text-accent">[DEPLOYED] Impact shipped to 30Cr+ users.</p>
                <span className="inline-block w-2 h-4 bg-primary/70 animate-pulse ml-0.5" />
              </div>
            </div>
          </motion.div>

          {/* Right - Principles */}
          <div className="space-y-5">
            {principles.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex gap-5 p-5 rounded-2xl border border-border/60 bg-card hover:border-primary/30 transition-all duration-300"
              >
                <span className="text-3xl font-black text-primary/20 group-hover:text-primary/40 transition-colors shrink-0">
                  {p.num}
                </span>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CultureSection;
