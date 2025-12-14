import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  BedDouble,
  User,
  Clock,
  AlertCircle,
  CheckCircle,
  Search,
} from "lucide-react";
import { Input } from "@/components/ui/input";

interface Room {
  id: string;
  number: string;
  type: "VIP" | "Kelas 1" | "Kelas 2" | "Kelas 3" | "ICU" | "NICU";
  status: "available" | "occupied" | "reserved" | "maintenance";
  patient?: {
    name: string;
    admissionDate: string;
    diagnosis: string;
    doctor: string;
  };
  floor: string;
}

const rooms: Room[] = [
  {
    id: "1",
    number: "VIP-101",
    type: "VIP",
    status: "occupied",
    floor: "Lantai 1",
    patient: {
      name: "Budi Hartono",
      admissionDate: "2024-01-10",
      diagnosis: "Post-operasi appendix",
      doctor: "Dr. Ahmad Fadli",
    },
  },
  {
    id: "2",
    number: "VIP-102",
    type: "VIP",
    status: "available",
    floor: "Lantai 1",
  },
  {
    id: "3",
    number: "VIP-103",
    type: "VIP",
    status: "reserved",
    floor: "Lantai 1",
  },
  {
    id: "4",
    number: "K1-201",
    type: "Kelas 1",
    status: "occupied",
    floor: "Lantai 2",
    patient: {
      name: "Siti Aminah",
      admissionDate: "2024-01-12",
      diagnosis: "Demam berdarah",
      doctor: "Dr. Rina Kartika",
    },
  },
  {
    id: "5",
    number: "K1-202",
    type: "Kelas 1",
    status: "available",
    floor: "Lantai 2",
  },
  {
    id: "6",
    number: "K1-203",
    type: "Kelas 1",
    status: "maintenance",
    floor: "Lantai 2",
  },
  {
    id: "7",
    number: "K2-301A",
    type: "Kelas 2",
    status: "occupied",
    floor: "Lantai 3",
    patient: {
      name: "Agus Permana",
      admissionDate: "2024-01-11",
      diagnosis: "Typhoid",
      doctor: "Dr. Budi Santoso",
    },
  },
  {
    id: "8",
    number: "K2-301B",
    type: "Kelas 2",
    status: "available",
    floor: "Lantai 3",
  },
  {
    id: "9",
    number: "ICU-01",
    type: "ICU",
    status: "occupied",
    floor: "Lantai 1",
    patient: {
      name: "Hendra Wijaya",
      admissionDate: "2024-01-13",
      diagnosis: "Kritis - pasca kecelakaan",
      doctor: "Dr. Agus Pratama",
    },
  },
  {
    id: "10",
    number: "ICU-02",
    type: "ICU",
    status: "available",
    floor: "Lantai 1",
  },
  {
    id: "11",
    number: "K3-401A",
    type: "Kelas 3",
    status: "occupied",
    floor: "Lantai 4",
    patient: {
      name: "Dewi Lestari",
      admissionDate: "2024-01-09",
      diagnosis: "Observasi demam",
      doctor: "Dr. Maya Sari",
    },
  },
  {
    id: "12",
    number: "K3-401B",
    type: "Kelas 3",
    status: "available",
    floor: "Lantai 4",
  },
];

const statusConfig = {
  available: {
    label: "Tersedia",
    class: "bg-success/10 text-success border-success/30",
    icon: CheckCircle,
  },
  occupied: {
    label: "Terisi",
    class: "bg-warning/10 text-warning border-warning/30",
    icon: User,
  },
  reserved: {
    label: "Dipesan",
    class: "bg-info/10 text-info border-info/30",
    icon: Clock,
  },
  maintenance: {
    label: "Perbaikan",
    class: "bg-muted text-muted-foreground border-muted",
    icon: AlertCircle,
  },
};

const roomTypes = ["Semua", "VIP", "Kelas 1", "Kelas 2", "Kelas 3", "ICU", "NICU"];

export default function Kamar() {
  const [selectedType, setSelectedType] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRooms = rooms.filter((room) => {
    const matchesType = selectedType === "Semua" || room.type === selectedType;
    const matchesSearch =
      room.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.patient?.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const stats = {
    total: rooms.length,
    available: rooms.filter((r) => r.status === "available").length,
    occupied: rooms.filter((r) => r.status === "occupied").length,
    reserved: rooms.filter((r) => r.status === "reserved").length,
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
            Manajemen Kamar
          </h1>
          <p className="text-muted-foreground">
            Monitoring ketersediaan kamar rawat inap real-time
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="medical-card p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-2">
                <BedDouble className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total Kamar</p>
              </div>
            </div>
          </div>
          <div className="medical-card p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-success/10 p-2">
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-success">{stats.available}</p>
                <p className="text-sm text-muted-foreground">Tersedia</p>
              </div>
            </div>
          </div>
          <div className="medical-card p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-warning/10 p-2">
                <User className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-warning">{stats.occupied}</p>
                <p className="text-sm text-muted-foreground">Terisi</p>
              </div>
            </div>
          </div>
          <div className="medical-card p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-info/10 p-2">
                <Clock className="h-5 w-5 text-info" />
              </div>
              <div>
                <p className="text-2xl font-bold text-info">{stats.reserved}</p>
                <p className="text-sm text-muted-foreground">Dipesan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari nomor kamar atau nama pasien..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {roomTypes.map((type) => (
              <Button
                key={type}
                variant={selectedType === type ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType(type)}
                className="whitespace-nowrap"
              >
                {type}
              </Button>
            ))}
          </div>
        </div>

        {/* Room Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredRooms.map((room, index) => {
            const StatusIcon = statusConfig[room.status].icon;
            return (
              <div
                key={room.id}
                className={cn(
                  "medical-card overflow-hidden transition-all hover:shadow-lg animate-slide-up",
                  room.status === "available" && "border-success/30",
                  room.status === "occupied" && "border-warning/30"
                )}
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <div className="flex items-center justify-between border-b border-border bg-muted/30 p-3">
                  <div className="flex items-center gap-2">
                    <BedDouble className="h-4 w-4 text-muted-foreground" />
                    <span className="font-semibold text-foreground">
                      {room.number}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className={statusConfig[room.status].class}
                  >
                    <StatusIcon className="mr-1 h-3 w-3" />
                    {statusConfig[room.status].label}
                  </Badge>
                </div>
                <div className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <Badge variant="secondary">{room.type}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {room.floor}
                    </span>
                  </div>
                  {room.patient ? (
                    <div className="space-y-2">
                      <div>
                        <p className="font-medium text-foreground">
                          {room.patient.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {room.patient.diagnosis}
                        </p>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        <p>Masuk: {room.patient.admissionDate}</p>
                        <p>{room.patient.doctor}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-16 items-center justify-center">
                      <p className="text-sm text-muted-foreground">
                        {room.status === "available"
                          ? "Siap digunakan"
                          : room.status === "reserved"
                          ? "Menunggu pasien"
                          : "Sedang dalam perbaikan"}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
}
