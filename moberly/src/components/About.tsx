import { motion } from "framer-motion";
import { Heart, Leaf, Users } from "lucide-react";

const values = [
  {
    icon: Leaf,
    title: "100% Organic",
    description: "We carefully source organic and all-natural products you can trust.",
  },
  {
    icon: Users,
    title: "Family Owned",
    description: "A neighbourhood staple run with love and personal care since 2009.",
  },
  {
    icon: Heart,
    title: "Community First",
    description: "Proudly serving our Toronto community with friendly, knowledgeable service.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-3">Our Story</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6 text-balance">
            One of Toronto's Most Beloved Health Food Stores
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            As a local family-owned organic grocer, we provide a wide variety of organic bulk foods,
            fresh produce, dairy, vitamins, supplements, and all-natural household and personal care products.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center p-8 rounded-2xl bg-card border border-border"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-5">
                <value.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
