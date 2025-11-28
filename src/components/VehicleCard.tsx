import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Gauge, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface VehicleCardProps {
  id: string;
  title: string;
  price: number;
  year?: number;
  mileage?: number;
  category: string;
  images: string[];
}

export const VehicleCard = ({ id, title, price, year, mileage, category, images }: VehicleCardProps) => {
  const categoryLabels = {
    car: "Araç",
    motorcycle: "Motorsiklet",
    accessory: "Aksesuar"
  };

  return (
    <Card className="card-gradient border-border hover:border-primary transition-all duration-300 overflow-hidden group">
      <div className="relative h-48 overflow-hidden bg-muted">
        {images && images.length > 0 ? (
          <img 
            src={images[0]} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            Görsel Yok
          </div>
        )}
        <div className="absolute top-2 right-2">
          <Badge variant="secondary">{categoryLabels[category as keyof typeof categoryLabels]}</Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="text-lg font-bold mb-2 truncate">{title}</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {year && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{year}</span>
            </div>
          )}
          {mileage && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Gauge className="h-4 w-4" />
              <span>{mileage.toLocaleString()} km</span>
            </div>
          )}
        </div>
        <p className="text-2xl font-bold text-primary">
          {price.toLocaleString()} ₺
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Link to={`/vehicles/${id}`} className="w-full">
          <Button variant="secondary" className="w-full gap-2 group">
            Detayları Gör
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};
