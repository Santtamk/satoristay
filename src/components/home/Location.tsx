import { MapPin } from "lucide-react";
import { CONTENT } from "@/constants/content";

const Location = () => {
  return (
    <section id="location" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-sans font-light text-foreground mb-4">
            {CONTENT.location.title}
          </h2>
          <p className="text-muted-foreground text-lg">{CONTENT.location.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Placeholder */}
          <div className="lg:col-span-2 h-[400px] bg-muted rounded-2xl overflow-hidden relative group">
            <iframe 
                src={CONTENT.location.mapEmbedUrl}
                width="100%" 
                height="100%" 
                style={{border:0, filter: "grayscale(100%) invert(0%)"}} 
                allowFullScreen={true} 
                loading="lazy"
                className="group-hover:grayscale-0 transition-all duration-700"
            />
          </div>

          {/* Nearby Gems */}
          <div className="bg-muted/30 p-8 rounded-2xl flex flex-col justify-center">
            <h3 className="text-xl font-medium mb-6 flex items-center gap-2">
              <MapPin className="text-primary" /> {CONTENT.location.nearbyTitle}
            </h3>
            <ul className="space-y-6">
              {CONTENT.location.nearbyItems.map((gem) => (
                <li key={gem.name} className="flex justify-between items-center border-b border-border/50 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-foreground">{gem.name}</p>
                    <p className="text-xs text-muted-foreground">{gem.type}</p>
                  </div>
                  <span className="text-xs font-semibold bg-white px-2 py-1 rounded text-primary">{gem.dist}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
