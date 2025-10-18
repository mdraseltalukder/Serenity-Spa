import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PackageCard from "@/components/PackageCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

const Membership = () => {
  const packages = [
    {
      name: "Wellness Explorer",
      description: "Perfect for those beginning their wellness journey",
      price: "99",
      period: "month",
      features: [
        "1 massage or facial per month",
        "10% discount on additional services",
        "Access to relaxation lounge",
        "Complimentary herbal tea",
        "Priority booking",
      ],
    },
    {
      name: "Serenity Plus",
      description: "Our most popular package for regular self-care",
      price: "179",
      period: "month",
      popular: true,
      features: [
        "2 premium treatments per month",
        "20% discount on additional services",
        "Unlimited lounge access",
        "Quarterly wellness consultation",
        "Member-exclusive events",
        "Complimentary aromatherapy products",
        "Guest privileges (bring a friend once/month)",
      ],
    },
    {
      name: "Elite Sanctuary",
      description: "Ultimate luxury and unlimited relaxation",
      price: "299",
      period: "month",
      features: [
        "4 premium treatments per month",
        "30% discount on all services",
        "Unlimited access to all facilities",
        "Monthly wellness consultation",
        "Priority event access",
        "Luxury product gift basket quarterly",
        "3 guest passes per month",
        "Personalized treatment plans",
      ],
    },
  ];

  const singlePackages = [
    {
      name: "Renewal Day",
      description: "A perfect introduction to our spa experience",
      price: "250",
      period: "session",
      features: [
        "90-minute signature massage",
        "60-minute luxury facial",
        "Light lunch included",
        "Full lounge access for the day",
      ],
    },
    {
      name: "Ultimate Retreat",
      description: "Complete rejuvenation experience",
      price: "450",
      period: "session",
      features: [
        "120-minute couples massage",
        "75-minute facial treatment each",
        "Full body scrub for both",
        "Gourmet lunch service",
        "Full-day lounge access",
        "Champagne and chocolates",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6">
              Membership & Packages
            </h1>
            <p className="text-xl text-muted-foreground">
              Invest in your wellness with our flexible membership options and curated spa packages
            </p>
          </div>
        </div>
      </section>

      {/* Monthly Memberships */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
              Monthly Memberships
            </h2>
            <p className="text-xl text-muted-foreground">
              Commit to your wellness journey with exclusive member benefits
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <PackageCard {...pkg} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Packages */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
              Single Visit Packages
            </h2>
            <p className="text-xl text-muted-foreground">
              Perfect for special occasions or gift-giving
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {singlePackages.map((pkg, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <PackageCard {...pkg} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="font-playfair text-4xl font-bold mb-4">
                Membership Benefits
              </h2>
              <p className="text-xl text-muted-foreground">
                All memberships include these amazing perks
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
              {[
                {
                  title: "Flexible Scheduling",
                  description: "Book and reschedule appointments easily with priority access",
                },
                {
                  title: "No Contracts",
                  description: "Cancel anytime with 30 days notice - no hidden fees",
                },
                {
                  title: "Roll Over Benefits",
                  description: "Unused monthly treatments roll over for up to 3 months",
                },
                {
                  title: "Birthday Bonus",
                  description: "Complimentary treatment during your birthday month",
                },
                {
                  title: "Exclusive Events",
                  description: "Access to members-only wellness workshops and events",
                },
                {
                  title: "Product Discounts",
                  description: "Special pricing on all retail spa products",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-all duration-300"
                >
                  <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <h2 className="font-playfair text-4xl font-bold mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  question: "Can I upgrade or downgrade my membership?",
                  answer: "Yes! You can change your membership tier at any time. Changes take effect at the start of your next billing cycle.",
                },
                {
                  question: "What happens if I miss a month?",
                  answer: "Your unused treatments roll over for up to 3 months, giving you flexibility to use them when it works best for you.",
                },
                {
                  question: "Can I share my membership benefits?",
                  answer: "While treatments are for the member only, some packages include guest passes that allow you to bring friends or family.",
                },
                {
                  question: "Is there a contract period?",
                  answer: "No long-term contracts! Our memberships are month-to-month. You can cancel anytime with 30 days notice.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-card p-6 rounded-xl">
                  <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary to-accent rounded-3xl p-12 text-center text-primary-foreground animate-fade-in">
            <Sparkles className="h-16 w-16 mx-auto mb-6 animate-float" />
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Wellness Journey?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join today and receive 20% off your first month of membership
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="shadow-xl">
                <Link to="/booking">Get Started</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/20"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Membership;
