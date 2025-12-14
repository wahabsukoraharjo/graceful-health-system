import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  Stethoscope,
  FileText,
  Pill,
  Search,
  User,
  Calendar,
  Clock,
  Save,
  Send,
  History,
} from "lucide-react";
import { toast } from "sonner";

interface Patient {
  id: string;
  name: string;
  mrn: string;
  age: number;
  gender: string;
  insurance: string;
  queueNumber: string;
  complaint: string;
}

const waitingPatients: Patient[] = [
  {
    id: "1",
    name: "Ahmad Suryadi",
    mrn: "MR-2024-001234",
    age: 45,
    gender: "L",
    insurance: "BPJS",
    queueNumber: "A-003",
    complaint: "Demam dan batuk 3 hari",
  },
  {
    id: "2",
    name: "Siti Rahayu",
    mrn: "MR-2024-001235",
    age: 32,
    gender: "P",
    insurance: "BPJS",
    queueNumber: "A-004",
    complaint: "Nyeri kepala berulang",
  },
  {
    id: "3",
    name: "Bambang Sutrisno",
    mrn: "MR-2024-001236",
    age: 58,
    gender: "L",
    insurance: "Umum",
    queueNumber: "A-005",
    complaint: "Kontrol tekanan darah",
  },
];

const icdCodes = [
  { code: "J00", description: "Acute nasopharyngitis [common cold]" },
  { code: "J06.9", description: "Acute upper respiratory infection, unspecified" },
  { code: "R51", description: "Headache" },
  { code: "I10", description: "Essential (primary) hypertension" },
  { code: "K30", description: "Functional dyspepsia" },
];

export default function RawatJalan() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [soapNote, setSoapNote] = useState({
    subjective: "",
    objective: "",
    assessment: "",
    plan: "",
  });

  const handleSaveSOAP = () => {
    toast.success("SOAP Note berhasil disimpan!");
  };

  const handleSendPrescription = () => {
    toast.success("E-Resep berhasil dikirim ke Farmasi!");
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
            Rawat Jalan - Poliklinik
          </h1>
          <p className="text-muted-foreground">
            Pemeriksaan dan rekam medis elektronik pasien rawat jalan
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Patient Queue */}
          <div className="lg:col-span-1">
            <div className="medical-card">
              <div className="border-b border-border p-4">
                <h3 className="font-semibold text-foreground">
                  Antrean Pasien
                </h3>
                <p className="text-sm text-muted-foreground">
                  {waitingPatients.length} pasien menunggu
                </p>
              </div>
              <div className="divide-y divide-border">
                {waitingPatients.map((patient) => (
                  <button
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient)}
                    className={cn(
                      "w-full p-4 text-left transition-colors hover:bg-muted/50",
                      selectedPatient?.id === patient.id && "bg-primary/5"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary text-sm">
                          {patient.queueNumber}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 overflow-hidden">
                        <p className="truncate font-medium text-foreground">
                          {patient.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {patient.complaint}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {selectedPatient ? (
              <div className="space-y-6">
                {/* Patient Info */}
                <div className="medical-card p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarFallback className="bg-primary/10 text-primary text-xl">
                          {selectedPatient.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h2 className="text-xl font-bold text-foreground">
                          {selectedPatient.name}
                        </h2>
                        <p className="text-muted-foreground">
                          {selectedPatient.mrn}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <Badge variant="secondary">
                            <User className="mr-1 h-3 w-3" />
                            {selectedPatient.gender === "L"
                              ? "Laki-laki"
                              : "Perempuan"}
                            , {selectedPatient.age} tahun
                          </Badge>
                          <Badge variant="outline">
                            {selectedPatient.insurance}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <History className="mr-2 h-4 w-4" />
                        Riwayat
                      </Button>
                    </div>
                  </div>
                </div>

                {/* SOAP Note Tabs */}
                <Tabs defaultValue="soap" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="soap">
                      <FileText className="mr-2 h-4 w-4" />
                      SOAP Note
                    </TabsTrigger>
                    <TabsTrigger value="prescription">
                      <Pill className="mr-2 h-4 w-4" />
                      E-Resep
                    </TabsTrigger>
                    <TabsTrigger value="diagnosis">
                      <Stethoscope className="mr-2 h-4 w-4" />
                      Diagnosis (ICD)
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="soap" className="space-y-4">
                    <div className="medical-card p-6">
                      <div className="grid gap-6">
                        {/* Subjective */}
                        <div className="space-y-2">
                          <Label className="text-base font-semibold">
                            S - Subjective (Keluhan)
                          </Label>
                          <Textarea
                            placeholder="Keluhan utama pasien, riwayat penyakit sekarang..."
                            className="min-h-[100px]"
                            value={soapNote.subjective}
                            onChange={(e) =>
                              setSoapNote({
                                ...soapNote,
                                subjective: e.target.value,
                              })
                            }
                          />
                        </div>

                        {/* Objective */}
                        <div className="space-y-2">
                          <Label className="text-base font-semibold">
                            O - Objective (Pemeriksaan Fisik)
                          </Label>
                          <div className="grid gap-4 sm:grid-cols-4">
                            <div className="space-y-2">
                              <Label className="text-sm">TD (mmHg)</Label>
                              <Input placeholder="120/80" />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm">Nadi (/menit)</Label>
                              <Input placeholder="80" />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm">Suhu (°C)</Label>
                              <Input placeholder="36.5" />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm">RR (/menit)</Label>
                              <Input placeholder="18" />
                            </div>
                          </div>
                          <Textarea
                            placeholder="Hasil pemeriksaan fisik lainnya..."
                            className="min-h-[80px]"
                            value={soapNote.objective}
                            onChange={(e) =>
                              setSoapNote({
                                ...soapNote,
                                objective: e.target.value,
                              })
                            }
                          />
                        </div>

                        {/* Assessment */}
                        <div className="space-y-2">
                          <Label className="text-base font-semibold">
                            A - Assessment (Diagnosis)
                          </Label>
                          <Textarea
                            placeholder="Diagnosis kerja dan diagnosis banding..."
                            className="min-h-[80px]"
                            value={soapNote.assessment}
                            onChange={(e) =>
                              setSoapNote({
                                ...soapNote,
                                assessment: e.target.value,
                              })
                            }
                          />
                        </div>

                        {/* Plan */}
                        <div className="space-y-2">
                          <Label className="text-base font-semibold">
                            P - Plan (Tatalaksana)
                          </Label>
                          <Textarea
                            placeholder="Rencana pengobatan, pemeriksaan penunjang, edukasi..."
                            className="min-h-[80px]"
                            value={soapNote.plan}
                            onChange={(e) =>
                              setSoapNote({ ...soapNote, plan: e.target.value })
                            }
                          />
                        </div>

                        <div className="flex justify-end gap-3">
                          <Button variant="outline">
                            <Clock className="mr-2 h-4 w-4" />
                            Simpan Draft
                          </Button>
                          <Button onClick={handleSaveSOAP}>
                            <Save className="mr-2 h-4 w-4" />
                            Simpan & Lanjutkan
                          </Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="prescription" className="space-y-4">
                    <div className="medical-card p-6">
                      <h3 className="mb-4 font-semibold text-foreground">
                        E-Resep (Electronic Prescription)
                      </h3>
                      <div className="space-y-4">
                        <div className="rounded-lg border border-border bg-muted/30 p-4">
                          <div className="grid gap-4 sm:grid-cols-4">
                            <div className="sm:col-span-2 space-y-2">
                              <Label>Nama Obat</Label>
                              <Input placeholder="Cari obat..." />
                            </div>
                            <div className="space-y-2">
                              <Label>Dosis</Label>
                              <Input placeholder="3x1" />
                            </div>
                            <div className="space-y-2">
                              <Label>Jumlah</Label>
                              <Input placeholder="10 tablet" />
                            </div>
                          </div>
                          <div className="mt-3 space-y-2">
                            <Label>Aturan Pakai</Label>
                            <Input placeholder="Setelah makan" />
                          </div>
                        </div>
                        <Button variant="outline" className="w-full">
                          + Tambah Obat
                        </Button>
                        <div className="flex justify-end">
                          <Button onClick={handleSendPrescription} variant="medical">
                            <Send className="mr-2 h-4 w-4" />
                            Kirim ke Farmasi
                          </Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="diagnosis" className="space-y-4">
                    <div className="medical-card p-6">
                      <h3 className="mb-4 font-semibold text-foreground">
                        Kodifikasi ICD-10 & ICD-9 CM
                      </h3>
                      <div className="space-y-4">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            placeholder="Cari kode diagnosis (ICD-10)..."
                            className="pl-10"
                          />
                        </div>
                        <div className="space-y-2">
                          {icdCodes.map((icd) => (
                            <div
                              key={icd.code}
                              className="flex items-center justify-between rounded-lg border border-border p-3 hover:bg-muted/50 cursor-pointer transition-colors"
                            >
                              <div>
                                <Badge variant="outline" className="mb-1">
                                  {icd.code}
                                </Badge>
                                <p className="text-sm text-foreground">
                                  {icd.description}
                                </p>
                              </div>
                              <Button variant="ghost" size="sm">
                                Pilih
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              <div className="medical-card flex h-96 items-center justify-center">
                <div className="text-center">
                  <Stethoscope className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                  <h3 className="text-lg font-semibold text-foreground">
                    Pilih Pasien
                  </h3>
                  <p className="text-muted-foreground">
                    Pilih pasien dari daftar antrean untuk memulai pemeriksaan
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
