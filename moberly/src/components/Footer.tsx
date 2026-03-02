const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <img src="/images/moberly-logo.png" alt="Moberly Natural Foods" className="h-10" />
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} Moberly Natural Foods. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
