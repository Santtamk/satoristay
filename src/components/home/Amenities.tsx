import { motion } from "framer-motion";
import { CONTENT } from "@/constants/content";

const Amenities = () => {
  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-sans font-light text-foreground mb-12">{CONTENT.amenities.title}</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {CONTENT.amenities.items.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center gap-3 p-4 hover:bg-white/50 rounded-xl transition-colors cursor-default"
            >
              <div className="bg-white p-4 rounded-full shadow-sm text-primary">
                <item.icon size={28} strokeWidth={1.5} />
              </div>
              <span className="text-sm font-medium text-foreground/80">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
