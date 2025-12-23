import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { CONTENT } from "@/constants/content";

const WhatsAppBtn = () => {
    return (
        <motion.a
            href={`https://wa.me/?text=${encodeURIComponent(CONTENT.whatsapp.message)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact us on WhatsApp"
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:brightness-110 transition-all"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
        >
            <motion.div
                className="absolute inset-0 rounded-full border border-[#25D366]"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <MessageCircle size={24} fill="white" className="relative z-10" />
        </motion.a>
    );
};

export default WhatsAppBtn;
