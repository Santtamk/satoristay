import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { CONTENT } from "@/constants/content";

const MeetHost = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Image Side */}
          <div className="md:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl"
            >
              <img
                src={CONTENT.host.image}
                alt="Your Host"
                loading="lazy"
                width={600}
                height={800}
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Superhost Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg flex items-center gap-3"
            >
              <div className="bg-primary/10 p-2 rounded-full">
                <CheckCircle2 className="text-primary" size={24} />
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">{CONTENT.host.superhost.label}</p>
                <p className="text-xs text-muted-foreground">{CONTENT.host.superhost.tenure}</p>
              </div>
            </motion.div>
          </div>

          {/* Content Side */}
          <div className="md:col-span-7 md:pl-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-sans font-light text-foreground mb-8"
            >
              {CONTENT.host.title}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed"
            >
              {CONTENT.host.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-10"
            >
              <button className="text-primary font-medium border-b border-primary pb-0.5 hover:opacity-80 transition-opacity">
                {CONTENT.host.cta}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetHost;
