import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Instagram } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-3">Find Us</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground text-balance">
            Visit Our Store
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">Location</h3>
                <p className="text-muted-foreground">
                  2044 Danforth Avenue, Toronto<br />
                  North side of the Danforth, between Woodbine and Coxwell<br />
                  Closest Subway: Woodbine Station
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">Hours</h3>
                <p className="text-muted-foreground">
                  Monday – Friday: 10:00 AM – 7:00 PM<br />
                  Saturday: 10:00 AM – 6:00 PM<br />
                  Sunday: 10:00 AM – 5:00 PM
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">Contact</h3>
                <p className="text-muted-foreground">(416) 690-8868</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">Follow Us</h3>
                <a
                  href="https://www.instagram.com/moberlynaturals"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  @moberlynaturals
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden border border-border h-[400px]"
          >
            <iframe
              title="Moberly Natural Foods location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2886.3!2d-79.3230!3d43.6830!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4cc9c5a65f0e7%3A0x2e8e7e8d8f8e8e8e!2s2044+Danforth+Ave%2C+Toronto%2C+ON!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
