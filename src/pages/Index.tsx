import { Hero } from "@/components/Hero";
import { CategoryCard } from "@/components/CategoryCard";
import { VehicleCard } from "@/components/VehicleCard";
import { Navbar } from "@/components/Navbar";
import { Car, Bike, Package } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const { data: vehicles } = useQuery({
    queryKey: ["featured-vehicles"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("vehicles")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(6);
      
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-16">
        <Hero />

        <section className="py-16 container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Kategoriler</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CategoryCard
              title="Araçlar"
              description="2. el araçları keşfedin"
              icon={Car}
              category="car"
            />
            <CategoryCard
              title="Motorsikletler"
              description="Motorsiklet ilanlarına göz atın"
              icon={Bike}
              category="motorcycle"
            />
            <CategoryCard
              title="Aksesuarlar"
              description="Otomotiv aksesuarları"
              icon={Package}
              category="accessory"
            />
          </div>
        </section>

        {vehicles && vehicles.length > 0 && (
          <section className="py-16 bg-card/50">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">Öne Çıkan İlanlar</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    id={vehicle.id}
                    title={vehicle.title}
                    price={Number(vehicle.price)}
                    year={vehicle.year ?? undefined}
                    mileage={vehicle.mileage ?? undefined}
                    category={vehicle.category}
                    images={vehicle.images as string[]}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Index;
