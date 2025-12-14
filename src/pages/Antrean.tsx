import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  CalendarClock,
  Volume2,
  SkipForward,
  CheckCircle,
  Clock,
  Users,
  Monitor,
} from "lucide-react";

interface QueueItem {
  number: string;
  name: string;
  poli: string;
  doctor: string;
  status: "waiting" | "calling" | "in-progress" | "done" | "skipped";
  checkInTime: string;
  estimatedTime?: string;
}

const initialQueue: QueueItem[] = [
  {
    number: "A-001",
    name: "Ahmad Suryadi",
    poli: "Poli Umum",
    doctor: "Dr. Budi Santoso",
    status: "in-progress",
    checkInTime: "08:15",
  },
  {
    number: "A-002",
    name: "Siti Rahayu",
    poli: "Poli Umum",
    doctor: "Dr. Budi Santoso",
    status: "calling",
    checkInTime: "08:20",
  },
  {
    number: "A-003",
    name: "Bambang Sutrisno",
    poli: "Poli Umum",
    doctor: "Dr. Budi Santoso",
    status: "waiting",
    checkInTime: "08:25",
    estimatedTime: "5 menit",
  },
  {
    number: "A-004",
    name: "Dewi Kusuma",
    poli: "Poli Umum",
    doctor: "Dr. Budi Santoso",
    status: "waiting",
    checkInTime: "08:30",
    estimatedTime: "15 menit",
  },
  {
    number: "B-001",
    name: "Maya Putri",
    poli: "Poli Anak",
    doctor: "Dr. Rina Sari",
    status: "calling",
    checkInTime: "08:22",
  },
  {
    number: "B-002",
    name: "Hendra Wijaya",
    poli: "Poli Anak",
    doctor: "Dr. Rina Sari",
    status: "waiting",
    checkInTime: "08:35",
    estimatedTime: "10 menit",
  },
];

const statusConfig = {
  waiting: {
    label: "Menunggu",
    class: "bg-muted text-muted-foreground",
    icon: Clock,
  },
  calling: {
    label: "Dipanggil",
    class: "bg-primary text-primary-foreground animate-pulse",
    icon: Volume2,
  },
  "in-progress": {
    label: "Sedang Dilayani",
    class: "bg-success text-success-foreground",
    icon: Users,
  },
  done: {
    label: "Selesai",
    class: "bg-success/20 text-success",
    icon: CheckCircle,
  },
  skipped: {
    label: "Dilewati",
    class: "bg-warning/20 text-warning",
    icon: SkipForward,
  },
};

export default function Antrean() {
  const [queue, setQueue] = useState(initialQueue);
  const [selectedPoli, setSelectedPoli] = useState<string>("all");

  const poliList = ["all", ...new Set(queue.map((q) => q.poli))];

  const filteredQueue =
    selectedPoli === "all"
      ? queue
      : queue.filter((q) => q.poli === selectedPoli);

  const callingQueue = filteredQueue.filter((q) => q.status === "calling");
  const waitingCount = filteredQueue.filter((q) => q.status === "waiting").length;

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
              Sistem Antrean
            </h1>
            <p className="text-muted-foreground">
              Manajemen antrean poliklinik real-time
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Monitor className="mr-2 h-4 w-4" />
              Display Mode
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="medical-card p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-2">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{waitingCount}</p>
                <p className="text-sm text-muted-foreground">Pasien Menunggu</p>
              </div>
            </div>
          </div>
          <div className="medical-card p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-success/10 p-2">
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {queue.filter((q) => q.status === "done").length}
                </p>
                <p className="text-sm text-muted-foreground">Selesai Hari Ini</p>
              </div>
            </div>
          </div>
          <div className="medical-card p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-warning/10 p-2">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">~12 min</p>
                <p className="text-sm text-muted-foreground">Rata-rata Tunggu</p>
              </div>
            </div>
          </div>
        </div>

        {/* Now Calling */}
        {callingQueue.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {callingQueue.map((item) => (
              <div
                key={item.number}
                className="medical-card overflow-hidden border-2 border-primary"
              >
                <div className="gradient-primary p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-primary-foreground/80">
                        SEDANG DIPANGGIL
                      </p>
                      <p className="text-4xl font-bold text-primary-foreground">
                        {item.number}
                      </p>
                    </div>
                    <Volume2 className="h-10 w-10 text-primary-foreground animate-pulse" />
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.poli} • {item.doctor}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <Button variant="success" size="sm" className="flex-1">
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Hadir
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <SkipForward className="mr-2 h-4 w-4" />
                      Lewati
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {poliList.map((poli) => (
            <Button
              key={poli}
              variant={selectedPoli === poli ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPoli(poli)}
              className="whitespace-nowrap"
            >
              {poli === "all" ? "Semua Poli" : poli}
            </Button>
          ))}
        </div>

        {/* Queue List */}
        <div className="medical-card overflow-hidden">
          <div className="border-b border-border bg-muted/50 p-4">
            <h3 className="font-semibold text-foreground">Daftar Antrean</h3>
          </div>
          <div className="divide-y divide-border">
            {filteredQueue.map((item, index) => {
              const StatusIcon = statusConfig[item.status].icon;
              return (
                <div
                  key={item.number}
                  className={cn(
                    "flex items-center justify-between p-4 transition-all",
                    item.status === "calling" && "bg-primary/5",
                    "hover:bg-muted/50 animate-slide-up"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-xl font-bold",
                        item.status === "calling"
                          ? "bg-primary text-primary-foreground shadow-glow"
                          : item.status === "in-progress"
                          ? "bg-success text-success-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {item.number}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.poli} • {item.doctor}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {item.estimatedTime && item.status === "waiting" && (
                      <div className="hidden text-right sm:block">
                        <p className="text-xs text-muted-foreground">
                          Estimasi
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {item.estimatedTime}
                        </p>
                      </div>
                    )}
                    <Badge className={statusConfig[item.status].class}>
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {statusConfig[item.status].label}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
