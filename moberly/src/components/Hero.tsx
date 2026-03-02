import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero-produce.jpg"
          alt="Fresh organic produce at Moberly Natural Foods"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      <div className="relative z-10 container text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src="/images/moberly-logo.png"
            alt="Moberly Natural Foods logo"
            className="h-24 md:h-32 mx-auto mb-8"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-primary-foreground mb-6 text-balance"
        >
          Local. Organic.
          <br />
          <span className="italic font-normal">Family Owned.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 font-body"
        >
          Toronto's beloved neighbourhood health food store — bringing you organic
          produce, bulk foods, vitamins and natural products since 2009.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#products"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-medium text-base hover:bg-primary/90 transition-colors"
          >
            Explore Products
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-8 py-3.5 rounded-lg font-medium text-base hover:bg-primary-foreground/10 transition-colors"
          >
            <MapPin className="h-4 w-4" />
            Visit Our Store
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
