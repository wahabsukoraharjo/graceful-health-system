import { cn } from "@/lib/utils";
import { Clock, User } from "lucide-react";

interface QueueItem {
  number: string;
  name: string;
  poli: string;
  status: "calling" | "waiting" | "done";
  estimatedTime?: string;
}

const mockQueue: QueueItem[] = [
  { number: "A-001", name: "Ahmad S.", poli: "Poli Umum", status: "calling" },
  { number: "A-002", name: "Budi W.", poli: "Poli Umum", status: "waiting", estimatedTime: "5 menit" },
  { number: "B-001", name: "Citra D.", poli: "Poli Anak", status: "waiting", estimatedTime: "10 menit" },
  { number: "A-003", name: "Dewi R.", poli: "Poli Umum", status: "waiting", estimatedTime: "15 menit" },
  { number: "C-001", name: "Eko P.", poli: "Poli Gigi", status: "waiting", estimatedTime: "20 menit" },
];

export function QueueDisplay() {
  return (
    <div className="medical-card overflow-hidden">
      <div className="gradient-primary p-4">
        <h3 className="text-lg font-semibold text-primary-foreground">
          Antrean Poliklinik
        </h3>
        <p className="text-sm text-primary-foreground/80">
          Real-time queue status
        </p>
      </div>
      <div className="divide-y divide-border">
        {mockQueue.map((item, index) => (
          <div
            key={item.number}
            className={cn(
              "flex items-center justify-between p-4 transition-all duration-200",
              item.status === "calling" && "bg-primary/5 animate-pulse-soft",
              "hover:bg-muted/50"
            )}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl font-bold",
                  item.status === "calling"
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {item.number}
              </div>
              <div>
                <p className="font-medium text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.poli}</p>
              </div>
            </div>
            <div className="text-right">
              {item.status === "calling" ? (
                <span className="status-badge status-success">
                  <span className="mr-1 h-2 w-2 rounded-full bg-success animate-pulse" />
                  Dipanggil
                </span>
              ) : (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{item.estimatedTime}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
