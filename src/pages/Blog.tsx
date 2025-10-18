import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import relaxationLounge from "@/assets/relaxation-lounge.jpg";
import spaProducts from "@/assets/spa-products.jpg";
import massageRoom from "@/assets/massage-room.jpg";
import facialTreatment from "@/assets/facial-treatment.jpg";

const Blog = () => {
  const blogPosts = [
    {
      title: "10 Benefits of Regular Massage Therapy",
      excerpt: "Discover how consistent massage therapy can improve your physical health, mental well-being, and overall quality of life.",
      author: "Dr. Sarah Mitchell",
      date: "Oct 15, 2025",
      image: massageRoom,
    },
    {
      title: "The Science Behind Aromatherapy",
      excerpt: "Learn how essential oils work with your body's chemistry to promote relaxation, reduce stress, and enhance wellness.",
      author: "Amanda Chen",
      date: "Oct 12, 2025",
      image: spaProducts,
    },
    {
      title: "Creating a Self-Care Routine That Works",
      excerpt: "Practical tips for building sustainable self-care habits that fit into your busy lifestyle and prioritize your wellness.",
      author: "Jennifer Williams",
      date: "Oct 8, 2025",
      image: relaxationLounge,
    },
    {
      title: "Understanding Different Facial Treatment Types",
      excerpt: "A comprehensive guide to various facial treatments and how to choose the right one for your unique skin type and concerns.",
      author: "Dr. Sarah Mitchell",
      date: "Oct 5, 2025",
      image: facialTreatment,
    },
    {
      title: "The Connection Between Stress and Physical Health",
      excerpt: "Exploring the scientific link between chronic stress and physical ailments, and how spa treatments can help break the cycle.",
      author: "Michael Torres",
      date: "Oct 1, 2025",
      image: massageRoom,
    },
    {
      title: "Natural Ingredients: What Makes Our Products Special",
      excerpt: "An inside look at the premium, organic ingredients we use in our treatments and why they make a difference.",
      author: "Amanda Chen",
      date: "Sep 28, 2025",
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
              Wellness Blog
            </h1>
            <p className="text-xl text-muted-foreground">
              Expert insights, tips, and guides for your wellness journey
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-card rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <img
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                    Featured
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <p className="text-sm text-muted-foreground mb-2">{blogPosts[0].date}</p>
                  <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-semibold text-primary">
                        {blogPosts[0].author.charAt(0)}
                      </span>
                    </div>
                    <span className="text-sm font-medium">{blogPosts[0].author}</span>
                  </div>
                  <button className="inline-flex items-center text-primary font-semibold hover:underline">
                    Read Full Article →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-playfair text-3xl font-bold mb-8 animate-fade-in">
              Recent Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.slice(1).map((post, index) => (
                <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                  <BlogCard {...post} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center animate-fade-in">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
              Stay Informed
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Subscribe to our newsletter for wellness tips, spa updates, and exclusive offers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-foreground"
              />
              <button className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
