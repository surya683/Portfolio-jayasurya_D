const Footer = () => (
  <footer className="border-t border-border/30 py-8 text-center text-sm text-muted-foreground">
    <div className="container mx-auto px-4">
      <p className="code-font">
        &copy; {new Date().getFullYear()} Dharmavarapu Jaya Surya. Built with{" "}
        <span className="text-primary">React</span> &amp;{" "}
        <span className="text-secondary">Tailwind CSS</span>.
      </p>
    </div>
  </footer>
);

export default Footer;
