import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  review: string;
  rating: number;
  image?: string;
}

const TestimonialCard = ({ name, review, rating, image }: TestimonialCardProps) => {
  return (
    <Card className="h-full hover:shadow-lg transition-all duration-300 animate-fade-in">
      <CardContent className="pt-6">
        <div className="flex items-center space-x-4 mb-4">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold">
            {name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold">{name}</p>
            <div className="flex space-x-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < rating ? "fill-accent text-accent" : "text-muted"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <p className="text-muted-foreground italic">"{review}"</p>
      </CardContent>
    </Card>
  );
};

export default TestimonialCard;
