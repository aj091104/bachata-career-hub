import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Send } from "lucide-react";

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-6 relative"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
            Don't see a role that fits?{" "}
            <span className="gradient-text">Write to us anyway.</span>
          </h2>
          <p className="mt-5 text-muted-foreground max-w-lg mx-auto leading-relaxed">
            We're always looking for outliers. If you believe in building financial freedom for India's self-employed, we want to hear from you.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#roles"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-all glow-primary"
            >
              View Open Roles
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="mailto:careers@bachatt.app"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-secondary transition-colors"
            >
              <Send className="w-4 h-4" />
              careers@bachatt.app
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
