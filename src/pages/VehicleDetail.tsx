import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Calendar, Gauge, Fuel, Settings } from "lucide-react";

const VehicleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: vehicle, isLoading } = useQuery({
    queryKey: ["vehicle", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("vehicles")
        .select("*")
        .eq("id", id)
        .single();
      
      if (error) throw error;
      return data;
    },
  });

  const categoryLabels = {
    car: "Araç",
    motorcycle: "Motorsiklet",
    accessory: "Aksesuar"
  };

  const fuelLabels = {
    gasoline: "Benzin",
    diesel: "Dizel",
    electric: "Elektrik",
    hybrid: "Hibrit",
    lpg: "LPG"
  };

  const transmissionLabels = {
    manual: "Manuel",
    automatic: "Otomatik",
    "semi-automatic": "Yarı Otomatik"
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 container mx-auto px-4">
          <p className="text-center text-muted-foreground">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 container mx-auto px-4">
          <p className="text-center text-muted-foreground">İlan bulunamadı</p>
        </div>
      </div>
    );
  }

  const images = vehicle.images as string[];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-6 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Geri
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              {images && images.length > 0 ? (
                <div className="rounded-lg overflow-hidden bg-muted">
                  <img
                    src={images[0]}
                    alt={vehicle.title}
                    className="w-full h-[400px] object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-lg bg-muted h-[400px] flex items-center justify-center">
                  <p className="text-muted-foreground">Görsel yok</p>
                </div>
              )}

              {images && images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 mt-4">
                  {images.slice(1, 5).map((img, idx) => (
                    <div key={idx} className="rounded-lg overflow-hidden bg-muted">
                      <img
                        src={img}
                        alt={`${vehicle.title} ${idx + 2}`}
                        className="w-full h-24 object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <Badge variant="secondary" className="mb-4">
                {categoryLabels[vehicle.category as keyof typeof categoryLabels]}
              </Badge>
              
              <h1 className="text-4xl font-bold mb-4">{vehicle.title}</h1>
              
              <p className="text-3xl font-bold text-primary mb-6">
                {Number(vehicle.price).toLocaleString()} ₺
              </p>

              {vehicle.description && (
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-2">Açıklama</h2>
                  <p className="text-muted-foreground">{vehicle.description}</p>
                </div>
              )}

              <div className="space-y-4 card-gradient p-6 rounded-lg">
                <h2 className="text-xl font-bold">Özellikler</h2>
                
                {vehicle.brand && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Marka</span>
                    <span className="font-semibold">{vehicle.brand}</span>
                  </div>
                )}

                {vehicle.model && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Model</span>
                    <span className="font-semibold">{vehicle.model}</span>
                  </div>
                )}

                {vehicle.year && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Yıl
                    </span>
                    <span className="font-semibold">{vehicle.year}</span>
                  </div>
                )}

                {vehicle.mileage && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Gauge className="h-4 w-4" />
                      Kilometre
                    </span>
                    <span className="font-semibold">{vehicle.mileage.toLocaleString()} km</span>
                  </div>
                )}

                {vehicle.fuel_type && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Fuel className="h-4 w-4" />
                      Yakıt
                    </span>
                    <span className="font-semibold">
                      {fuelLabels[vehicle.fuel_type as keyof typeof fuelLabels]}
                    </span>
                  </div>
                )}

                {vehicle.transmission && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Vites
                    </span>
                    <span className="font-semibold">
                      {transmissionLabels[vehicle.transmission as keyof typeof transmissionLabels]}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VehicleDetail;
