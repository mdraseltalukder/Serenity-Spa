import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, Heart, Leaf, Shield } from "lucide-react";
import relaxationLounge from "@/assets/relaxation-lounge.jpg";
import spaProducts from "@/assets/spa-products.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6">
              Our Story
            </h1>
            <p className="text-xl text-muted-foreground">
              A sanctuary dedicated to your wellness, peace, and rejuvenation since 2015
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <img
                src={relaxationLounge}
                alt="Spa Interior"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
            <div className="animate-fade-in">
              <h2 className="font-playfair text-4xl font-bold mb-6">
                Creating a Haven of Tranquility
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                Founded in 2015, Serenity Spa & Wellness was born from a passion for holistic healing 
                and a vision to create a sanctuary where guests could escape the stresses of daily life.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Our founder, Dr. Amelia Winters, combined her expertise in traditional wellness practices 
                with modern spa therapies to create a unique approach to relaxation and rejuvenation.
              </p>
              <p className="text-lg text-muted-foreground">
                Today, we're proud to be recognized as one of the premier wellness destinations, 
                serving thousands of guests who trust us with their self-care journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-card p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 animate-fade-in">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-3">Compassion</h3>
              <p className="text-muted-foreground">
                We care deeply about the well-being of every guest who walks through our doors
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-3">Excellence</h3>
              <p className="text-muted-foreground">
                We strive for the highest standards in every treatment and service we provide
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-3">Sustainability</h3>
              <p className="text-muted-foreground">
                We use eco-friendly products and practices to protect our planet
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-3">Integrity</h3>
              <p className="text-muted-foreground">
                We operate with transparency, honesty, and respect in all our relationships
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in order-2 lg:order-1">
              <h2 className="font-playfair text-4xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                To provide a transformative wellness experience that nurtures the mind, body, and spirit 
                through expert care, luxurious treatments, and a peaceful sanctuary environment.
              </p>
              <h3 className="font-playfair text-2xl font-semibold mb-4">We Believe:</h3>
              <ul className="space-y-3">
                {[
                  "Self-care is essential, not indulgent",
                  "Wellness is a holistic journey",
                  "Every person deserves moments of peace",
                  "Natural healing complements modern treatments",
                  "Community and connection enhance wellness"
                ].map((belief, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="text-primary mt-1">✦</span>
                    <span className="text-lg text-muted-foreground">{belief}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="animate-fade-in order-1 lg:order-2">
              <img
                src={spaProducts}
                alt="Spa Products"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="font-playfair text-4xl font-bold mb-6">
              Certified & Trusted
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our spa and therapists hold certifications from leading wellness organizations worldwide
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {["International Spa Association", "Certified Massage Therapists", "Organic Product Alliance", "Wellness Council"].map((cert, index) => (
                <div key={index} className="bg-card p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                  <Award className="h-10 w-10 text-primary mx-auto mb-2" />
                  <p className="text-sm font-medium">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
