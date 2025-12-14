import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Hospital,
  Search,
  Plus,
  User,
  Calendar,
  BedDouble,
  Activity,
  FileText,
  Heart,
  Thermometer,
  Droplets,
  Wind,
  Clock,
  ClipboardList,
  LogOut,
} from "lucide-react";

// Mock data for inpatients
const inpatients = [
  {
    id: "RI-001",
    name: "Ahmad Suryadi",
    nik: "3201234567890001",
    room: "VIP-01",
    class: "VIP",
    bed: "A",
    doctor: "Dr. Budi Santoso, Sp.PD",
    diagnosis: "Demam Berdarah Dengue",
    admissionDate: "2024-01-10",
    status: "active",
    vitals: { bp: "120/80", hr: 78, temp: 37.2, rr: 18, spo2: 98 },
  },
  {
    id: "RI-002",
    name: "Siti Rahayu",
    nik: "3201234567890002",
    room: "ICU-02",
    class: "ICU",
    bed: "B",
    doctor: "Dr. Dewi Kartika, Sp.JP",
    diagnosis: "Gagal Jantung Kongestif",
    admissionDate: "2024-01-08",
    status: "critical",
    vitals: { bp: "90/60", hr: 110, temp: 38.1, rr: 24, spo2: 92 },
  },
  {
    id: "RI-003",
    name: "Budi Prakoso",
    nik: "3201234567890003",
    room: "301",
    class: "Kelas 1",
    bed: "C",
    doctor: "Dr. Andi Wijaya, Sp.B",
    diagnosis: "Post Appendectomy",
    admissionDate: "2024-01-12",
    status: "recovering",
    vitals: { bp: "118/75", hr: 72, temp: 36.8, rr: 16, spo2: 99 },
  },
  {
    id: "RI-004",
    name: "Rina Wulandari",
    nik: "3201234567890004",
    room: "205",
    class: "Kelas 2",
    bed: "A",
    doctor: "Dr. Maya Indah, Sp.OG",
    diagnosis: "Post Sectio Caesaria",
    admissionDate: "2024-01-11",
    status: "active",
    vitals: { bp: "115/70", hr: 80, temp: 36.9, rr: 18, spo2: 98 },
  },
];

// Mock CPPT entries
const cpptEntries = [
  {
    id: 1,
    date: "2024-01-12 08:00",
    author: "Dr. Budi Santoso, Sp.PD",
    role: "Dokter",
    subjective: "Pasien mengeluh demam turun-naik sejak 3 hari, nyeri sendi",
    objective: "TD: 120/80, Nadi: 78x/mnt, Suhu: 37.2°C, Trombosit: 95.000",
    assessment: "DHF Grade II",
    plan: "Infus RL 30 tpm, Paracetamol 3x500mg, Cek DL/6jam",
  },
  {
    id: 2,
    date: "2024-01-12 14:00",
    author: "Ns. Ani Susanti",
    role: "Perawat",
    subjective: "Pasien masih demam, mual berkurang",
    objective: "TD: 118/78, Nadi: 80x/mnt, Suhu: 37.5°C, intake cairan baik",
    assessment: "Kondisi stabil, monitoring ketat",
    plan: "Lanjutkan terapi, observasi tanda perdarahan",
  },
  {
    id: 3,
    date: "2024-01-12 18:00",
    author: "Ahli Gizi Dewi",
    role: "Gizi",
    subjective: "Nafsu makan menurun, mual",
    objective: "Intake kalori 60% dari kebutuhan",
    assessment: "Asupan nutrisi kurang",
    plan: "Diet TKTP lunak, porsi kecil tapi sering",
  },
];

export default function RawatInap() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(inpatients[0]);
  const [showCPPTDialog, setShowCPPTDialog] = useState(false);
  const [showDischargeDialog, setShowDischargeDialog] = useState(false);

  const filteredPatients = inpatients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.room.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "critical":
        return "bg-critical/10 text-critical border-critical/20";
      case "active":
        return "bg-warning/10 text-warning border-warning/20";
      case "recovering":
        return "bg-success/10 text-success border-success/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "critical":
        return "Kritis";
      case "active":
        return "Dalam Perawatan";
      case "recovering":
        return "Pemulihan";
      default:
        return status;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Dokter":
        return "bg-primary/10 text-primary";
      case "Perawat":
        return "bg-secondary/10 text-secondary";
      case "Gizi":
        return "bg-success/10 text-success";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Hospital className="h-8 w-8 text-primary" />
              Rawat Inap
            </h1>
            <p className="text-muted-foreground mt-1">
              Manajemen pasien rawat inap dan CPPT terintegrasi
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <BedDouble className="mr-2 h-4 w-4" />
              Bed Management
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Admisi Baru
            </Button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Patient List */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Daftar Pasien</CardTitle>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Cari pasien atau kamar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-2 max-h-[600px] overflow-y-auto">
              {filteredPatients.map((patient) => (
                <div
                  key={patient.id}
                  onClick={() => setSelectedPatient(patient)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedPatient.id === patient.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-foreground">{patient.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {patient.room} - {patient.class}
                      </p>
                    </div>
                    <Badge className={getStatusColor(patient.status)}>
                      {getStatusLabel(patient.status)}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {patient.diagnosis}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Patient Details */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    {selectedPatient.name}
                  </CardTitle>
                  <CardDescription>
                    No. RM: {selectedPatient.id} | NIK: {selectedPatient.nik}
                  </CardDescription>
                </div>
                <Badge className={getStatusColor(selectedPatient.status)}>
                  {getStatusLabel(selectedPatient.status)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
                  <TabsTrigger value="cppt">CPPT</TabsTrigger>
                  <TabsTrigger value="orders">Orders</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <BedDouble className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Kamar:</span>
                        <span className="font-medium">{selectedPatient.room} ({selectedPatient.class})</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">DPJP:</span>
                        <span className="font-medium">{selectedPatient.doctor}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Tanggal Masuk:</span>
                        <span className="font-medium">{selectedPatient.admissionDate}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Diagnosa:</span>
                        <span className="font-medium">{selectedPatient.diagnosis}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Lama Rawat:</span>
                        <span className="font-medium">4 Hari</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Dialog open={showCPPTDialog} onOpenChange={setShowCPPTDialog}>
                      <DialogTrigger asChild>
                        <Button>
                          <ClipboardList className="mr-2 h-4 w-4" />
                          Tambah CPPT
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Tambah Catatan CPPT</DialogTitle>
                          <DialogDescription>
                            Catatan Perkembangan Pasien Terintegrasi untuk {selectedPatient.name}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Tanggal & Waktu</Label>
                              <Input type="datetime-local" />
                            </div>
                            <div>
                              <Label>Profesi</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Pilih profesi" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="dokter">Dokter</SelectItem>
                                  <SelectItem value="perawat">Perawat</SelectItem>
                                  <SelectItem value="gizi">Ahli Gizi</SelectItem>
                                  <SelectItem value="farmasi">Farmasi</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div>
                            <Label>Subjective</Label>
                            <Textarea placeholder="Keluhan pasien..." />
                          </div>
                          <div>
                            <Label>Objective</Label>
                            <Textarea placeholder="Hasil pemeriksaan fisik, lab, dll..." />
                          </div>
                          <div>
                            <Label>Assessment</Label>
                            <Textarea placeholder="Kesimpulan/diagnosis..." />
                          </div>
                          <div>
                            <Label>Plan</Label>
                            <Textarea placeholder="Rencana tindakan..." />
                          </div>
                          <Button className="w-full">Simpan CPPT</Button>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Dialog open={showDischargeDialog} onOpenChange={setShowDischargeDialog}>
                      <DialogTrigger asChild>
                        <Button variant="outline">
                          <LogOut className="mr-2 h-4 w-4" />
                          Discharge
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Proses Pulang Pasien</DialogTitle>
                          <DialogDescription>
                            Buat resume medis dan proses administrasi kepulangan
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Kondisi Pulang</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih kondisi" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="sembuh">Sembuh</SelectItem>
                                <SelectItem value="membaik">Membaik</SelectItem>
                                <SelectItem value="aps">Atas Permintaan Sendiri</SelectItem>
                                <SelectItem value="rujuk">Dirujuk</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Resume Medis</Label>
                            <Textarea placeholder="Ringkasan perawatan..." rows={4} />
                          </div>
                          <div>
                            <Label>Obat Pulang</Label>
                            <Textarea placeholder="Daftar obat yang dibawa pulang..." rows={3} />
                          </div>
                          <div>
                            <Label>Instruksi Pulang</Label>
                            <Textarea placeholder="Instruksi untuk pasien..." rows={3} />
                          </div>
                          <Button className="w-full">Proses Discharge</Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </TabsContent>

                <TabsContent value="vitals" className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-5">
                    <Card className="text-center">
                      <CardContent className="pt-4">
                        <Heart className="h-8 w-8 mx-auto text-critical mb-2" />
                        <p className="text-2xl font-bold">{selectedPatient.vitals.bp}</p>
                        <p className="text-xs text-muted-foreground">Tekanan Darah</p>
                      </CardContent>
                    </Card>
                    <Card className="text-center">
                      <CardContent className="pt-4">
                        <Activity className="h-8 w-8 mx-auto text-primary mb-2" />
                        <p className="text-2xl font-bold">{selectedPatient.vitals.hr}</p>
                        <p className="text-xs text-muted-foreground">Nadi (x/mnt)</p>
                      </CardContent>
                    </Card>
                    <Card className="text-center">
                      <CardContent className="pt-4">
                        <Thermometer className="h-8 w-8 mx-auto text-warning mb-2" />
                        <p className="text-2xl font-bold">{selectedPatient.vitals.temp}°C</p>
                        <p className="text-xs text-muted-foreground">Suhu</p>
                      </CardContent>
                    </Card>
                    <Card className="text-center">
                      <CardContent className="pt-4">
                        <Wind className="h-8 w-8 mx-auto text-secondary mb-2" />
                        <p className="text-2xl font-bold">{selectedPatient.vitals.rr}</p>
                        <p className="text-xs text-muted-foreground">RR (x/mnt)</p>
                      </CardContent>
                    </Card>
                    <Card className="text-center">
                      <CardContent className="pt-4">
                        <Droplets className="h-8 w-8 mx-auto text-success mb-2" />
                        <p className="text-2xl font-bold">{selectedPatient.vitals.spo2}%</p>
                        <p className="text-xs text-muted-foreground">SpO2</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Input Vital Signs</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-3">
                        <div>
                          <Label>Tekanan Darah (mmHg)</Label>
                          <Input placeholder="120/80" />
                        </div>
                        <div>
                          <Label>Nadi (x/menit)</Label>
                          <Input type="number" placeholder="80" />
                        </div>
                        <div>
                          <Label>Suhu (°C)</Label>
                          <Input type="number" step="0.1" placeholder="36.5" />
                        </div>
                        <div>
                          <Label>Respirasi (x/menit)</Label>
                          <Input type="number" placeholder="18" />
                        </div>
                        <div>
                          <Label>SpO2 (%)</Label>
                          <Input type="number" placeholder="98" />
                        </div>
                        <div className="flex items-end">
                          <Button className="w-full">Simpan TTV</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="cppt" className="space-y-4">
                  <div className="space-y-4">
                    {cpptEntries.map((entry) => (
                      <Card key={entry.id}>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Badge className={getRoleColor(entry.role)}>{entry.role}</Badge>
                              <span className="font-medium">{entry.author}</span>
                            </div>
                            <span className="text-sm text-muted-foreground">{entry.date}</span>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <div>
                            <span className="font-medium text-primary">S: </span>
                            <span className="text-muted-foreground">{entry.subjective}</span>
                          </div>
                          <div>
                            <span className="font-medium text-secondary">O: </span>
                            <span className="text-muted-foreground">{entry.objective}</span>
                          </div>
                          <div>
                            <span className="font-medium text-warning">A: </span>
                            <span className="text-muted-foreground">{entry.assessment}</span>
                          </div>
                          <div>
                            <span className="font-medium text-success">P: </span>
                            <span className="text-muted-foreground">{entry.plan}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="orders" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Order Aktif</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium">Infus RL 500ml</p>
                          <p className="text-sm text-muted-foreground">30 tetes/menit</p>
                        </div>
                        <Badge>Aktif</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium">Paracetamol 500mg</p>
                          <p className="text-sm text-muted-foreground">3x1 Oral</p>
                        </div>
                        <Badge>Aktif</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium">Cek Darah Lengkap</p>
                          <p className="text-sm text-muted-foreground">Setiap 6 jam</p>
                        </div>
                        <Badge variant="outline">Terjadwal</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
