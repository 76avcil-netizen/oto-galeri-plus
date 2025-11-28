import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  category: string;
}

export const CategoryCard = ({ title, description, icon: Icon, category }: CategoryCardProps) => {
  return (
    <Link to={`/vehicles?category=${category}`}>
      <Card className="card-gradient border-border hover:border-primary transition-all duration-300 hover:scale-105 cursor-pointer group">
        <CardContent className="p-6 flex flex-col items-center text-center gap-4">
          <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
            <Icon className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-muted-foreground">{description}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
