import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroSpa from "@/assets/hero-spa.jpg";
import massageRoom from "@/assets/massage-room.jpg";
import facialTreatment from "@/assets/facial-treatment.jpg";
import relaxationLounge from "@/assets/relaxation-lounge.jpg";
import spaProducts from "@/assets/spa-products.jpg";
import spaTherapist from "@/assets/spa-therapist.jpg";

const Gallery = () => {
  const galleryItems = [
    {
      image: heroSpa,
      title: "Meditation Room",
      category: "Interior",
    },
    {
      image: massageRoom,
      title: "Massage Therapy Room",
      category: "Treatment Rooms",
    },
    {
      image: facialTreatment,
      title: "Luxury Facial Treatment",
      category: "Treatments",
    },
    {
      image: relaxationLounge,
      title: "Relaxation Lounge",
      category: "Interior",
    },
    {
      image: spaProducts,
      title: "Premium Spa Products",
      category: "Products",
    },
    {
      image: spaTherapist,
      title: "Professional Therapist",
      category: "Treatments",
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
              Gallery
            </h1>
            <p className="text-xl text-muted-foreground">
              Step inside our tranquil sanctuary and explore the serene spaces where relaxation meets luxury
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm font-medium text-accent mb-1">{item.category}</p>
                    <h3 className="font-playfair text-2xl font-semibold">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h2 className="font-playfair text-4xl font-bold mb-6">
              Experience It Yourself
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              While our photos capture the beauty of our spa, nothing compares to experiencing 
              the peaceful ambiance in person. Book your visit today and discover your sanctuary.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/booking"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Book a Visit
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Schedule a Tour
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
