import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Patient {
  id: string;
  name: string;
  mrn: string;
  type: "rawat-jalan" | "rawat-inap" | "igd";
  doctor: string;
  time: string;
}

const recentPatients: Patient[] = [
  {
    id: "1",
    name: "Ahmad Suryadi",
    mrn: "MR-2024-001234",
    type: "rawat-jalan",
    doctor: "Dr. Budi Santoso",
    time: "09:30",
  },
  {
    id: "2",
    name: "Siti Rahayu",
    mrn: "MR-2024-001235",
    type: "rawat-inap",
    doctor: "Dr. Dewi Kusuma",
    time: "09:15",
  },
  {
    id: "3",
    name: "Hendra Wijaya",
    mrn: "MR-2024-001236",
    type: "igd",
    doctor: "Dr. Agus Pratama",
    time: "09:00",
  },
  {
    id: "4",
    name: "Maya Putri",
    mrn: "MR-2024-001237",
    type: "rawat-jalan",
    doctor: "Dr. Rina Sari",
    time: "08:45",
  },
  {
    id: "5",
    name: "Bambang Sutrisno",
    mrn: "MR-2024-001238",
    type: "rawat-jalan",
    doctor: "Dr. Budi Santoso",
    time: "08:30",
  },
];

const typeLabels = {
  "rawat-jalan": { label: "Rawat Jalan", class: "bg-info/10 text-info" },
  "rawat-inap": { label: "Rawat Inap", class: "bg-warning/10 text-warning" },
  igd: { label: "IGD", class: "bg-critical/10 text-critical" },
};

export function RecentPatients() {
  return (
    <div className="medical-card">
      <div className="border-b border-border p-4">
        <h3 className="text-lg font-semibold text-foreground">
          Pasien Terbaru
        </h3>
        <p className="text-sm text-muted-foreground">
          Pasien yang baru didaftarkan hari ini
        </p>
      </div>
      <div className="divide-y divide-border">
        {recentPatients.map((patient, index) => (
          <div
            key={patient.id}
            className="flex items-center justify-between p-4 transition-colors hover:bg-muted/50 animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary/10 text-primary font-medium">
                  {patient.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-foreground">{patient.name}</p>
                <p className="text-sm text-muted-foreground">{patient.mrn}</p>
              </div>
            </div>
            <div className="text-right">
              <Badge
                variant="secondary"
                className={cn("mb-1", typeLabels[patient.type].class)}
              >
                {typeLabels[patient.type].label}
              </Badge>
              <p className="text-xs text-muted-foreground">{patient.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
