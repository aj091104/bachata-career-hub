const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-[10px]">B</span>
          </div>
          <span className="text-sm font-semibold text-foreground">Bachatt</span>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Bachatt. Building financial freedom for Bharat's self-employed.
        </p>
        <div className="flex items-center gap-4">
          <a href="https://bachattapp.com" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            Website
          </a>
          <a href="https://www.linkedin.com/company/bachattapp" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            LinkedIn
          </a>
          <a href="mailto:careers@bachatt.app" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
