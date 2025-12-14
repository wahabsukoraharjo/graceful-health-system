import { cn } from "@/lib/utils";
import { BedDouble } from "lucide-react";

interface BedStatus {
  type: string;
  total: number;
  occupied: number;
  available: number;
}

const bedData: BedStatus[] = [
  { type: "VIP", total: 10, occupied: 8, available: 2 },
  { type: "Kelas 1", total: 20, occupied: 15, available: 5 },
  { type: "Kelas 2", total: 40, occupied: 32, available: 8 },
  { type: "Kelas 3", total: 60, occupied: 45, available: 15 },
  { type: "ICU", total: 8, occupied: 6, available: 2 },
  { type: "NICU", total: 6, occupied: 4, available: 2 },
];

export function BedAvailability() {
  return (
    <div className="medical-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Ketersediaan Kamar
          </h3>
          <p className="text-sm text-muted-foreground">Real-time bed status</p>
        </div>
        <div className="rounded-xl bg-primary/10 p-2">
          <BedDouble className="h-5 w-5 text-primary" />
        </div>
      </div>
      <div className="space-y-4">
        {bedData.map((bed, index) => {
          const occupancyRate = (bed.occupied / bed.total) * 100;
          return (
            <div
              key={bed.type}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  {bed.type}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "text-sm font-bold",
                      bed.available <= 2 ? "text-critical" : "text-success"
                    )}
                  >
                    {bed.available} tersedia
                  </span>
                  <span className="text-xs text-muted-foreground">
                    / {bed.total}
                  </span>
                </div>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    occupancyRate >= 90
                      ? "bg-critical"
                      : occupancyRate >= 70
                      ? "bg-warning"
                      : "bg-success"
                  )}
                  style={{ width: `${occupancyRate}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
