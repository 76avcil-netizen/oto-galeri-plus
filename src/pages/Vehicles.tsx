import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { VehicleCard } from "@/components/VehicleCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";

const Vehicles = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || "all");

  const { data: vehicles, isLoading } = useQuery({
    queryKey: ["vehicles", selectedCategory],
    queryFn: async () => {
      let query = supabase.from("vehicles").select("*");
      
      if (selectedCategory !== "all") {
        query = query.eq("category", selectedCategory as 'car' | 'motorcycle' | 'accessory');
      }
      
      const { data, error } = await query.order("created_at", { ascending: false });
      
      if (error) throw error;
      return data;
    },
  });

  const filteredVehicles = vehicles?.filter((vehicle) =>
    vehicle.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vehicle.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vehicle.model?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16 container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Tüm İlanlar</h1>
          <p className="text-muted-foreground">Aradığınız aracı bulun</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Araç, marka veya model ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Kategori seçin" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tüm Kategoriler</SelectItem>
              <SelectItem value="car">Araçlar</SelectItem>
              <SelectItem value="motorcycle">Motorsikletler</SelectItem>
              <SelectItem value="accessory">Aksesuarlar</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Yükleniyor...</p>
          </div>
        ) : filteredVehicles && filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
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
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">İlan bulunamadı</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Vehicles;
