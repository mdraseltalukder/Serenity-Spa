import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import massageRoom from "@/assets/massage-room.jpg";
import facialTreatment from "@/assets/facial-treatment.jpg";
import relaxationLounge from "@/assets/relaxation-lounge.jpg";
import spaProducts from "@/assets/spa-products.jpg";

const Services = () => {
  const services = [
    {
      title: "Swedish Massage",
      description: "A gentle, relaxing massage using long strokes to release tension and improve circulation throughout your body.",
      duration: "60 min",
      price: "120",
      image: massageRoom,
    },
    {
      title: "Deep Tissue Massage",
      description: "Intensive massage focusing on deep muscle layers to relieve chronic tension and pain.",
      duration: "75 min",
      price: "140",
      image: massageRoom,
    },
    {
      title: "Hot Stone Therapy",
      description: "Smooth, heated stones placed on key points to melt away tension and promote deep relaxation.",
      duration: "90 min",
      price: "165",
      image: massageRoom,
    },
    {
      title: "Luxury Facial",
      description: "Deep cleansing and rejuvenating facial treatment using premium organic products tailored to your skin type.",
      duration: "75 min",
      price: "150",
      image: facialTreatment,
    },
    {
      title: "Anti-Aging Treatment",
      description: "Advanced facial therapy targeting fine lines, wrinkles, and age spots for radiant, youthful skin.",
      duration: "90 min",
      price: "185",
      image: facialTreatment,
    },
    {
      title: "Hydrating Facial",
      description: "Intensive moisture therapy to restore and maintain your skin's natural hydration balance.",
      duration: "60 min",
      price: "130",
      image: facialTreatment,
    },
    {
      title: "Aromatherapy Session",
      description: "Holistic therapy using essential oils to balance mind, body, and spirit while promoting deep relaxation.",
      duration: "90 min",
      price: "180",
      image: relaxationLounge,
    },
    {
      title: "Body Scrub",
      description: "Exfoliating treatment to remove dead skin cells, leaving your skin smooth, soft, and glowing.",
      duration: "60 min",
      price: "125",
      image: spaProducts,
    },
    {
      title: "Couples Massage",
      description: "Share a relaxing massage experience in our couples suite with your loved one.",
      duration: "75 min",
      price: "280",
      image: relaxationLounge,
    },
    {
      title: "Prenatal Massage",
      description: "Gentle, specialized massage designed specifically for expecting mothers to ease pregnancy discomfort.",
      duration: "60 min",
      price: "135",
      image: massageRoom,
    },
    {
      title: "Reflexology",
      description: "Therapeutic foot massage focusing on pressure points that correspond to organs and systems throughout the body.",
      duration: "45 min",
      price: "95",
      image: relaxationLounge,
    },
    {
      title: "Ultimate Spa Day",
      description: "Full day package including massage, facial, body scrub, lunch, and access to all spa facilities.",
      duration: "6 hours",
      price: "450",
      image: spaProducts,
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
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground">
              Explore our comprehensive range of premium spa treatments and wellness services, 
              each designed to rejuvenate your body and calm your mind
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.05}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto animate-fade-in">
            <h2 className="font-playfair text-4xl font-bold mb-8 text-center">
              What to Expect
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card p-8 rounded-2xl">
                <h3 className="font-playfair text-2xl font-semibold mb-4">Before Your Visit</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Arrive 15 minutes early to complete paperwork
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Communicate any health concerns or preferences
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Wear comfortable clothing
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Avoid heavy meals before your treatment
                  </li>
                </ul>
              </div>
              <div className="bg-card p-8 rounded-2xl">
                <h3 className="font-playfair text-2xl font-semibold mb-4">During Your Treatment</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    All treatments performed by certified therapists
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Premium organic products used
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Private, peaceful treatment rooms
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Complimentary herbal tea and refreshments
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
