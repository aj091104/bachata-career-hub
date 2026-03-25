import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, MapPin, Clock, Briefcase } from "lucide-react";

const departments = ["All", "Engineering", "Product & Design", "Business & Growth", "Partnerships"];

const roles = [
  {
    title: "Senior Backend Engineer",
    dept: "Engineering",
    location: "Gurgaon",
    type: "Full-time",
    experience: "3-6 years",
  },
  {
    title: "Senior Frontend Engineer",
    dept: "Engineering",
    location: "Gurgaon",
    type: "Full-time",
    experience: "3-6 years",
  },
  {
    title: "Mobile Engineer (React Native)",
    dept: "Engineering",
    location: "Gurgaon",
    type: "Full-time",
    experience: "2-5 years",
  },
  {
    title: "Product Designer",
    dept: "Product & Design",
    location: "Gurgaon",
    type: "Full-time",
    experience: "2-5 years",
  },
  {
    title: "Product Manager",
    dept: "Product & Design",
    location: "Gurgaon",
    type: "Full-time",
    experience: "3-6 years",
  },
  {
    title: "Growth Lead",
    dept: "Business & Growth",
    location: "Gurgaon",
    type: "Full-time",
    experience: "4-7 years",
  },
  {
    title: "Partnerships Manager",
    dept: "Partnerships",
    location: "Gurgaon",
    type: "Full-time",
    experience: "3-5 years",
  },
];

const OpenRolesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All" ? roles : roles.filter((r) => r.dept === activeTab);

  return (
    <section id="roles" className="py-24 md:py-32 surface-sunken">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Open Roles</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Find your{" "}
            <span className="gradient-text">place.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            We're hiring across teams. Find your niche and help us redefine how Bharat manages its money.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setActiveTab(dept)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === dept
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Roles list */}
        <div className="max-w-3xl mx-auto space-y-3">
          {filtered.map((role, i) => (
            <motion.a
              key={role.title}
              href="mailto:careers@bachatt.app"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group flex items-center justify-between p-5 rounded-2xl border border-border/60 bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer"
            >
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {role.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-3 h-3" />
                    {role.dept}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {role.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {role.experience}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </motion.a>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12">No open roles in this department right now.</p>
        )}
      </div>
    </section>
  );
};

export default OpenRolesSection;
