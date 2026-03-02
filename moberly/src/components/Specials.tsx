import { motion } from "framer-motion";
import { ExternalLink, Tag } from "lucide-react";

const Specials = () => {
  return (
    <section id="specials" className="py-24 bg-primary">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-foreground/15 text-primary-foreground mb-6">
            <Tag className="h-6 w-6" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-6 text-balance">
            Monthly Specials
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-10 leading-relaxed">
            Check out our latest deals on bulk food, produce, dairy, vitamins, supplements and more.
            We update our specials every month to bring you the best value on organic products.
          </p>
          <a
            href="http://blog.moberlynaturalfoods.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-3.5 rounded-lg font-medium text-base hover:bg-primary-foreground/90 transition-colors"
          >
            View Our Blog
            <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Specials;
