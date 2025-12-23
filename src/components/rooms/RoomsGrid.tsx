import { useState, lazy, Suspense } from "react";
import "yet-another-react-lightbox/styles.css";
import { Users, Bed, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { CONTENT } from "@/constants/content";

const Lightbox = lazy(() => import("yet-another-react-lightbox"));

const RoomsGrid = () => {
  const [index, setIndex] = useState(-1);
  const [currentRoomSlides, setCurrentRoomSlides] = useState<any[]>([]);

  const handleOpenLightbox = (slides: any[]) => {
    setCurrentRoomSlides(slides);
    setIndex(0);
  };

  return (
    <section id="rooms" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-sans font-light text-foreground mb-4">{CONTENT.rooms.title}</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">{CONTENT.rooms.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CONTENT.rooms.items.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group cursor-pointer"
            >
              <div 
                className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6"
                onClick={() => handleOpenLightbox(room.gallery)}
              >
                <img 
                  src={room.image} 
                  alt={room.name} 
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                <button 
                  aria-label={`View gallery for ${room.name}`}
                  className="absolute top-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0"
                >
                  <ArrowUpRight size={20} className="text-foreground" />
                </button>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-medium text-foreground mb-1">{room.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Users size={14} /> {room.capacity}</span>
                    <span className="flex items-center gap-1"><Bed size={14} /> {room.bed}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-primary block">{room.price}</span>
                  <span className="text-xs text-muted-foreground">/ night</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Suspense fallback={null}>
        {index >= 0 && (
          <Lightbox
            index={index}
            slides={currentRoomSlides}
            open={index >= 0}
            close={() => setIndex(-1)}
          />
        )}
      </Suspense>
    </section>
  );
};

export default RoomsGrid;
