import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Siren,
  Clock,
  User,
  AlertTriangle,
  Heart,
  Activity,
  Thermometer,
  Wind,
  Plus,
} from "lucide-react";

interface EmergencyPatient {
  id: string;
  name: string;
  age: number;
  gender: string;
  arrivalTime: string;
  triage: "red" | "yellow" | "green" | "black";
  chiefComplaint: string;
  vitals: {
    bp: string;
    hr: string;
    temp: string;
    rr: string;
    spo2: string;
  };
  status: "waiting" | "treatment" | "observation" | "transfer";
}

const emergencyPatients: EmergencyPatient[] = [
  {
    id: "1",
    name: "Hendra Kusuma",
    age: 55,
    gender: "L",
    arrivalTime: "08:15",
    triage: "red",
    chiefComplaint: "Nyeri dada akut, sesak napas",
    vitals: { bp: "90/60", hr: "120", temp: "37.2", rr: "28", spo2: "88%" },
    status: "treatment",
  },
  {
    id: "2",
    name: "Rina Marlina",
    age: 28,
    gender: "P",
    arrivalTime: "08:45",
    triage: "yellow",
    chiefComplaint: "Kecelakaan lalu lintas, fraktur tangan",
    vitals: { bp: "110/70", hr: "95", temp: "36.8", rr: "20", spo2: "98%" },
    status: "treatment",
  },
  {
    id: "3",
    name: "Agus Pratama",
    age: 42,
    gender: "L",
    arrivalTime: "09:00",
    triage: "yellow",
    chiefComplaint: "Demam tinggi 3 hari, kejang",
    vitals: { bp: "120/80", hr: "102", temp: "39.5", rr: "22", spo2: "96%" },
    status: "observation",
  },
  {
    id: "4",
    name: "Dewi Susanti",
    age: 35,
    gender: "P",
    arrivalTime: "09:20",
    triage: "green",
    chiefComplaint: "Luka robek di kaki",
    vitals: { bp: "115/75", hr: "78", temp: "36.6", rr: "16", spo2: "99%" },
    status: "waiting",
  },
  {
    id: "5",
    name: "Budi Hartono",
    age: 68,
    gender: "L",
    arrivalTime: "09:30",
    triage: "red",
    chiefComplaint: "Stroke, kelemahan sisi kanan",
    vitals: { bp: "180/110", hr: "88", temp: "37.0", rr: "18", spo2: "94%" },
    status: "treatment",
  },
];

const triageConfig = {
  red: {
    label: "Merah - Kritis",
    class: "triage-red",
    description: "Mengancam jiwa, perlu penanganan segera",
    bgClass: "bg-triage-red/10 border-triage-red/30",
  },
  yellow: {
    label: "Kuning - Urgent",
    class: "triage-yellow",
    description: "Perlu penanganan cepat, tidak mengancam jiwa",
    bgClass: "bg-triage-yellow/10 border-triage-yellow/30",
  },
  green: {
    label: "Hijau - Non-Urgent",
    class: "triage-green",
    description: "Dapat menunggu, kondisi stabil",
    bgClass: "bg-triage-green/10 border-triage-green/30",
  },
  black: {
    label: "Hitam - DOA",
    class: "triage-black",
    description: "Meninggal / tidak dapat ditolong",
    bgClass: "bg-triage-black/10 border-triage-black/30",
  },
};

const statusConfig = {
  waiting: { label: "Menunggu", class: "bg-muted text-muted-foreground" },
  treatment: { label: "Dalam Penanganan", class: "bg-primary text-primary-foreground" },
  observation: { label: "Observasi", class: "bg-warning text-warning-foreground" },
  transfer: { label: "Rujuk/Pindah", class: "bg-info text-info-foreground" },
};

export default function IGD() {
  const [selectedTriage, setSelectedTriage] = useState<string>("all");

  const filteredPatients =
    selectedTriage === "all"
      ? emergencyPatients
      : emergencyPatients.filter((p) => p.triage === selectedTriage);

  const stats = {
    total: emergencyPatients.length,
    red: emergencyPatients.filter((p) => p.triage === "red").length,
    yellow: emergencyPatients.filter((p) => p.triage === "yellow").length,
    green: emergencyPatients.filter((p) => p.triage === "green").length,
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
              Instalasi Gawat Darurat (IGD)
            </h1>
            <p className="text-muted-foreground">
              Sistem Triage dan Monitoring Pasien Emergency
            </p>
          </div>
          <Button variant="destructive" size="lg">
            <Plus className="mr-2 h-5 w-5" />
            Pasien Baru Darurat
          </Button>
        </div>

        {/* Triage Stats */}
        <div className="grid gap-4 sm:grid-cols-4">
          <div
            className={cn(
              "medical-card p-4 border-2 cursor-pointer transition-all",
              selectedTriage === "all" ? "border-primary" : "border-transparent"
            )}
            onClick={() => setSelectedTriage("all")}
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-2">
                <Siren className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total Pasien</p>
              </div>
            </div>
          </div>
          <div
            className={cn(
              "medical-card p-4 border-2 cursor-pointer transition-all",
              selectedTriage === "red" ? "border-triage-red" : "border-transparent"
            )}
            onClick={() => setSelectedTriage("red")}
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-triage-red/10 p-2">
                <AlertTriangle className="h-5 w-5 text-triage-red" />
              </div>
              <div>
                <p className="text-2xl font-bold text-triage-red">{stats.red}</p>
                <p className="text-sm text-muted-foreground">Triage Merah</p>
              </div>
            </div>
          </div>
          <div
            className={cn(
              "medical-card p-4 border-2 cursor-pointer transition-all",
              selectedTriage === "yellow"
                ? "border-triage-yellow"
                : "border-transparent"
            )}
            onClick={() => setSelectedTriage("yellow")}
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-triage-yellow/10 p-2">
                <Clock className="h-5 w-5 text-triage-yellow" />
              </div>
              <div>
                <p className="text-2xl font-bold text-triage-yellow">
                  {stats.yellow}
                </p>
                <p className="text-sm text-muted-foreground">Triage Kuning</p>
              </div>
            </div>
          </div>
          <div
            className={cn(
              "medical-card p-4 border-2 cursor-pointer transition-all",
              selectedTriage === "green"
                ? "border-triage-green"
                : "border-transparent"
            )}
            onClick={() => setSelectedTriage("green")}
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-triage-green/10 p-2">
                <User className="h-5 w-5 text-triage-green" />
              </div>
              <div>
                <p className="text-2xl font-bold text-triage-green">
                  {stats.green}
                </p>
                <p className="text-sm text-muted-foreground">Triage Hijau</p>
              </div>
            </div>
          </div>
        </div>

        {/* Patient Cards */}
        <div className="space-y-4">
          {filteredPatients.map((patient, index) => (
            <div
              key={patient.id}
              className={cn(
                "medical-card overflow-hidden border-l-4 animate-slide-up",
                patient.triage === "red" && "border-l-triage-red",
                patient.triage === "yellow" && "border-l-triage-yellow",
                patient.triage === "green" && "border-l-triage-green"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="p-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  {/* Patient Info */}
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-xl text-lg font-bold text-primary-foreground",
                        triageConfig[patient.triage].class
                      )}
                    >
                      {patient.triage === "red" ? (
                        <AlertTriangle className="h-7 w-7" />
                      ) : (
                        patient.name.charAt(0)
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {patient.name}
                        </h3>
                        <Badge className={triageConfig[patient.triage].class}>
                          {triageConfig[patient.triage].label}
                        </Badge>
                        <Badge className={statusConfig[patient.status].class}>
                          {statusConfig[patient.status].label}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {patient.gender === "L" ? "Laki-laki" : "Perempuan"},{" "}
                        {patient.age} tahun • Tiba: {patient.arrivalTime}
                      </p>
                      <p className="mt-2 font-medium text-foreground">
                        {patient.chiefComplaint}
                      </p>
                    </div>
                  </div>

                  {/* Vitals */}
                  <div className="grid grid-cols-5 gap-3 rounded-lg bg-muted/50 p-3">
                    <div className="text-center">
                      <div className="flex justify-center text-muted-foreground">
                        <Activity className="h-4 w-4" />
                      </div>
                      <p className="text-xs text-muted-foreground">TD</p>
                      <p
                        className={cn(
                          "text-sm font-bold",
                          patient.vitals.bp.startsWith("9") ||
                            patient.vitals.bp.startsWith("18")
                            ? "text-critical"
                            : "text-foreground"
                        )}
                      >
                        {patient.vitals.bp}
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="flex justify-center text-muted-foreground">
                        <Heart className="h-4 w-4" />
                      </div>
                      <p className="text-xs text-muted-foreground">HR</p>
                      <p
                        className={cn(
                          "text-sm font-bold",
                          parseInt(patient.vitals.hr) > 100
                            ? "text-critical"
                            : "text-foreground"
                        )}
                      >
                        {patient.vitals.hr}
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="flex justify-center text-muted-foreground">
                        <Thermometer className="h-4 w-4" />
                      </div>
                      <p className="text-xs text-muted-foreground">Temp</p>
                      <p
                        className={cn(
                          "text-sm font-bold",
                          parseFloat(patient.vitals.temp) >= 38
                            ? "text-critical"
                            : "text-foreground"
                        )}
                      >
                        {patient.vitals.temp}°
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="flex justify-center text-muted-foreground">
                        <Wind className="h-4 w-4" />
                      </div>
                      <p className="text-xs text-muted-foreground">RR</p>
                      <p
                        className={cn(
                          "text-sm font-bold",
                          parseInt(patient.vitals.rr) > 24
                            ? "text-critical"
                            : "text-foreground"
                        )}
                      >
                        {patient.vitals.rr}
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="flex justify-center text-muted-foreground">
                        <Activity className="h-4 w-4" />
                      </div>
                      <p className="text-xs text-muted-foreground">SpO2</p>
                      <p
                        className={cn(
                          "text-sm font-bold",
                          parseInt(patient.vitals.spo2) < 95
                            ? "text-critical"
                            : "text-foreground"
                        )}
                      >
                        {patient.vitals.spo2}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm">Lihat Detail</Button>
                  <Button variant="outline" size="sm">
                    Update Triage
                  </Button>
                  <Button variant="outline" size="sm">
                    Rekam Medis
                  </Button>
                  {patient.triage === "red" && (
                    <Button variant="destructive" size="sm">
                      Alert Tim Medis
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
