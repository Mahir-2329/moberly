import { motion } from "framer-motion";

const categories = [
  {
    title: "Fresh Produce",
    description: "Locally sourced organic fruits and vegetables, delivered fresh daily.",
    image: "/images/produce.jpg",
  },
  {
    title: "Bulk Foods",
    description: "Grains, nuts, seeds, dried fruits and more — buy only what you need.",
    image: "/images/bulk-food.jpg",
  },
  {
    title: "Vitamins & Supplements",
    description: "Premium natural vitamins, minerals and health supplements.",
    image: "/images/vitamins.jpg",
  },
  {
    title: "Organic Dairy",
    description: "Farm-fresh organic milk, cheese, yogurt and dairy alternatives.",
    image: "/images/dairy.jpg",
  },
];

const Products = () => {
  return (
    <section id="products" className="py-24 bg-card">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-3">What We Offer</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground text-balance">
            Naturally Good Products
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-background border border-border"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">{cat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{cat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
