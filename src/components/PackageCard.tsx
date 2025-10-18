import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

interface PackageCardProps {
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
}

const PackageCard = ({ name, description, price, period, features, popular }: PackageCardProps) => {
  return (
    <Card className={`relative overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-in ${popular ? "border-2 border-primary" : ""}`}>
      {popular && (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-primary to-accent text-primary-foreground px-4 py-1 text-sm font-semibold">
          Most Popular
        </div>
      )}
      <CardHeader className={popular ? "pt-8" : ""}>
        <CardTitle className="font-playfair text-2xl">{name}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <div className="mt-4">
          <span className="text-4xl font-bold font-playfair">${price}</span>
          <span className="text-muted-foreground">/{period}</span>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start space-x-3">
              <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full" variant={popular ? "default" : "outline"}>
          <Link to="/booking">Get Started</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PackageCard;
