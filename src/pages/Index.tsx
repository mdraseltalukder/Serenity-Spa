import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Heart, Award, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import heroImage from "@/assets/hero-spa.jpg";
import massageRoom from "@/assets/massage-room.jpg";
import facialTreatment from "@/assets/facial-treatment.jpg";
import relaxationLounge from "@/assets/relaxation-lounge.jpg";

const Index = () => {
  const featuredServices = [
    {
      title: "Swedish Massage",
      description: "A gentle, relaxing massage to release tension and improve circulation throughout your body.",
      duration: "60 min",
      price: "120",
      image: massageRoom,
    },
    {
      title: "Luxury Facial",
      description: "Deep cleansing and rejuvenating facial treatment using premium organic products.",
      duration: "75 min",
      price: "150",
      image: facialTreatment,
    },
    {
      title: "Aromatherapy Session",
      description: "Holistic therapy using essential oils to balance mind, body, and spirit.",
      duration: "90 min",
      price: "180",
      image: relaxationLounge,
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      review: "The most relaxing experience I've ever had. The therapists are incredibly skilled and the atmosphere is pure tranquility.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      review: "I visit Serenity Spa monthly for my massage therapy. It's helped tremendously with my stress management and overall wellness.",
      rating: 5,
    },
    {
      name: "Emma Williams",
      review: "From the moment you walk in, you feel the peaceful energy. The facial treatments are absolutely divine!",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Serenity Spa Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Your Journey to
              <span className="block bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                Complete Serenity
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Experience the ultimate in relaxation and rejuvenation at our luxury spa sanctuary. 
              Expert therapists, premium treatments, and a tranquil atmosphere await you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-lg px-8 py-6 shadow-xl">
                <Link to="/booking">
                  Book Your Experience
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-card hover:shadow-lg transition-all duration-300 animate-fade-in">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-2">Award-Winning</h3>
              <p className="text-muted-foreground">Recognized for excellence in spa services and customer satisfaction</p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-card hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-2">Expert Therapists</h3>
              <p className="text-muted-foreground">Certified professionals with years of experience in holistic wellness</p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-card hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-2">Holistic Approach</h3>
              <p className="text-muted-foreground">Nurturing mind, body, and spirit for complete wellness</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
              Featured Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular treatments designed to rejuvenate your body and calm your mind
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <Sparkles className="h-12 w-12 mx-auto mb-4 animate-float" />
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
            Special Opening Offer
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Book your first visit this month and receive 20% off any premium treatment package
          </p>
          <Button asChild size="lg" variant="secondary" className="shadow-xl">
            <Link to="/membership">Explore Packages</Link>
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Real experiences from our valued guests
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-secondary to-accent/20 rounded-3xl p-12 md:p-16 text-center animate-fade-in">
            <h2 className="font-playfair text-3xl md:text-5xl font-bold mb-6">
              Ready to Begin Your Wellness Journey?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Book your appointment today and discover the transformative power of true relaxation
            </p>
            <Button asChild size="lg" className="shadow-xl text-lg px-8 py-6">
              <Link to="/booking">
                Book Your Appointment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
