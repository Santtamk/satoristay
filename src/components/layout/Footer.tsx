import { CONTENT } from "@/constants/content";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-2xl font-bold font-sans">{CONTENT.footer.brand}</h3>
          <p className="text-white/60 text-sm mt-2">{CONTENT.footer.tagline}</p>
        </div>
        
        <div className="flex gap-6 text-sm text-white/60">
            {CONTENT.footer.links.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-white transition-colors">{link.name}</a>
            ))}
        </div>

        <div className="text-xs text-white/40">
            {CONTENT.footer.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
