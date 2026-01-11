import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { CONTENT } from "@/constants/content";

const Reviews = () => {
  return (
    <section id="reviews" className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-6 mb-10">
        <h2 className="text-3xl md:text-4xl font-sans font-light text-foreground mb-4">{CONTENT.reviews.title}</h2>
        <p className="text-muted-foreground">{CONTENT.reviews.subtitle}</p>
      </div>

      {/* Mobile: Horizontal Scroll */}
      <div className="flex overflow-x-auto pb-8 gap-6 px-6 snap-x snap-mandatory no-scrollbar select-none cursor-grab active:cursor-grabbing lg:hidden">
        {CONTENT.reviews.items.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex-none w-[350px] snap-center bg-white/50 backdrop-blur-sm border border-white/20 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-1 text-yellow-500 mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            
            <p className="text-foreground/80 font-light italic mb-6 leading-relaxed">
              "{review.text}"
            </p>

            <div className="flex items-center gap-4">
              <img 
                src={review.avatar} 
                alt={review.name} 
                loading="lazy"
                width={40}
                height={40}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="font-medium text-foreground text-sm">{review.name}</h4>
                <p className="text-muted-foreground text-xs">{review.date}</p>
              </div>
            </div>
          </motion.div>
        ))}
        {/* Padding for end of list */}
        <div className="w-6 shrink-0" /> 
      </div>

      {/* Desktop: Grid Layout */}
      <div className="hidden lg:grid lg:grid-cols-2 xl:grid-cols-4 gap-6 container mx-auto px-6">
        {CONTENT.reviews.items.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="bg-white/50 backdrop-blur-sm border border-white/20 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-1 text-yellow-500 mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            
            <p className="text-foreground/80 font-light italic mb-6 leading-relaxed">
              "{review.text}"
            </p>

            <div className="flex items-center gap-4">
              <img 
                src={review.avatar} 
                alt={review.name} 
                loading="lazy"
                width={40}
                height={40}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h4 className="font-medium text-foreground text-sm">{review.name}</h4>
                <p className="text-muted-foreground text-xs">{review.date}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
