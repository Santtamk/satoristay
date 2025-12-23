import { Wifi, Coffee, MapPin, Car, Monitor, Utensils } from "lucide-react";

export const CONTENT = {
  nav: {
    logo: "Satoristay",
    links: [
      { name: "Home", href: "#" },
      { name: "Rooms", href: "#rooms" },
      { name: "Reviews", href: "#reviews" },
      { name: "FAQ", href: "#faq" },
      { name: "Location", href: "#location" },
    ],
    cta: "Book Your Stay",
  },
  hero: {
    title: "Find Your Zen at Satoristay",
    subtitle: "Curated living spaces for the modern traveler.",
    cta: "Explore Rooms",
    backgroundImage: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1920&auto=format&fit=crop",
  },
  reviews: {
    title: "Guest Love",
    subtitle: "Hear from our recent visitors.",
    items: [
      {
        id: 1,
        name: "Sarah Jenkins",
        date: "Oct 2023",
        rating: 5,
        text: "Absolutely stunning. The attention to detail in the decor and the peaceful atmosphere made our weekend getaway perfect.",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
      },
      {
        id: 2,
        name: "Michael Chen",
        date: "Nov 2023",
        rating: 5,
        text: "A true sanctuary in the city. The amenities were top-notch and the host was incredibly welcoming.",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
      },
      {
        id: 3,
        name: "Emma Wilson",
        date: "Dec 2023",
        rating: 5,
        text: "I've stayed in many luxury rentals, but Satoristay stands out. The bed was like sleeping on a cloud.",
        avatar: "https://i.pravatar.cc/150?u=a04258114e29026302d",
      },
      {
        id: 4,
        name: "James Rodriguez",
        date: "Jan 2024",
        rating: 5,
        text: "Clean, modern, and very tech-friendly. The high-speed wifi and workspace were perfect for my remote work week.",
        avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
      },
    ],
  },
  rooms: {
    title: "Our Sanctuaries",
    subtitle: "Designed for clarity, comfort, and calm.",
    items: [
      {
        id: 1,
        name: "The Zen Suite",
        price: "$250",
        capacity: "2 Guests",
        bed: "King Bed",
        image: "https://images.unsplash.com/photo-1616594039964-40891a90963d?q=80&w=1200&auto=format&fit=crop",
        gallery: [
          { src: "https://images.unsplash.com/photo-1616594039964-40891a90963d?q=80&w=1600&auto=format&fit=crop" },
          { src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop" },
          { src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600&auto=format&fit=crop" }
        ]
      },
      {
        id: 2,
        name: "Minimalist Studio",
        price: "$180",
        capacity: "2 Guests",
        bed: "Queen Bed",
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
        gallery: [
          { src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop" },
          { src: "https://images.unsplash.com/photo-1616594039964-40891a90963d?q=80&w=1600&auto=format&fit=crop" }
        ]
      },
      {
        id: 3,
        name: "Garden Villa",
        price: "$450",
        capacity: "4 Guests",
        bed: "2 King Beds",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1200&auto=format&fit=crop",
        gallery: [
          { src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600&auto=format&fit=crop" },
          { src: "https://images.unsplash.com/photo-1616594039964-40891a90963d?q=80&w=1600&auto=format&fit=crop" }
        ]
      },
    ],
  },
  amenities: {
    title: "Thoughtful Amenities",
    items: [
      { icon: Wifi, label: "Fast Wifi 6E" },
      { icon: Utensils, label: "Chef's Kitchen" },
      { icon: Monitor, label: "Dedicated Workspace" },
      { icon: Car, label: "Free Parking" },
      { icon: Coffee, label: "Artisan Coffee Bar" },
      { icon: MapPin, label: "City Center Access" },
    ],
  },
  host: {
    title: "Meet Elena, your host.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop",
    superhost: {
      label: "Superhost",
      tenure: "5+ Years Hosting"
    },
    bio: [
      "I built Satoristay as a response to the chaotic pace of modern life. After my travels through Kyoto and Scandinavia, I fell in love with the idea of 'living mostly with less'.",
      "My goal is to provide you not just a place to sleep, but a space to breathe. Whether you're here for creative work or deep rest, I've curated every corner to support your stillness."
    ],
    cta: "Contact Host",
  },
  faqs: {
    title: "House Rules & Common Questions",
    subtitle: "Everything you need to know for a seamless stay.",
    items: [
      {
        title: "Check-in / Check-out Times",
        content: "Check-in is from 3:00 PM onwards, and check-out is strictly by 11:00 AM to allow our cleaning team to prepare for the next guests. Self check-in is available via smart lock."
      },
      {
        title: "Party & Noise Policy",
        content: "To maintain the zen atmosphere for all neighbors, we have a strict no-party policy. Quiet hours are observed from 10:00 PM to 8:00 AM."
      },
      {
        title: "Pet Policy",
        content: "We love animals, but currently, only specific units are pet-friendly. Please inquire before booking if you plan to bring a furry friend. An additional cleaning fee applies."
      },
      {
        title: "Cancellation Policy",
        content: "Full refund for cancellations made within 48 hours of booking, if the check-in date is at least 14 days away. 50% refund for cancellations made at least 7 days before check-in."
      }
    ],
  },
  location: {
    title: "The Neighborhood",
    subtitle: "A quiet enclave, steps from the pulse of the city.",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.120019207481!2d-122.4194186846816!3d37.7749292797596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858085d7b5b5b5%3A0x5a5a5a5a5a5a5a5a!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1623865489578!5m2!1sen!2sus",
    nearbyTitle: "Nearby Gems",
    nearbyItems: [
      { name: "Blue Bottle Coffee", type: "Cafe", dist: "2 min walk" },
      { name: "Dolores Park", type: "Nature", dist: "10 min walk" },
      { name: "Tartine Bakery", type: "Bakery", dist: "5 min walk" },
      { name: "MOMA Museum", type: "Culture", dist: "15 min Uber" },
    ],
  },
  footer: {
    brand: "Satoristay",
    tagline: "Curated spaces for modern living.",
    links: [
      { name: "Instagram", href: "#" },
      { name: "Airbnb", href: "#" },
      { name: "Contact", href: "#" },
    ],
    copyright: `© ${new Date().getFullYear()} Satoristay. All rights reserved.`
  },
  whatsapp: {
    message: "Hi Satoristay, I have a query...",
  },
};
