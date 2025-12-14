import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Shield,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  RefreshCw,
  Link2,
  User,
  Calendar,
  Building2,
  CreditCard,
  Activity,
  Clock,
} from "lucide-react";

// Mock SEP data
const sepRecords = [
  {
    noSep: "0089123456789012345",
    noKartu: "0001234567890",
    nama: "Ahmad Suryadi",
    tglLahir: "1985-05-15",
    jenisKelamin: "L",
    noRm: "RI-001",
    tglSep: "2024-01-10",
    faskes: "RS Harapan Sehat",
    diagnosa: "A91 - Demam Berdarah Dengue",
    kelasRawat: "Kelas 1",
    jenisPelayanan: "Rawat Inap",
    status: "active",
  },
  {
    noSep: "0089123456789012346",
    noKartu: "0001234567891",
    nama: "Siti Rahayu",
    tglLahir: "1978-08-22",
    jenisKelamin: "P",
    noRm: "RI-002",
    tglSep: "2024-01-08",
    faskes: "RS Harapan Sehat",
    diagnosa: "I50.0 - Gagal Jantung Kongestif",
    kelasRawat: "Kelas 1",
    jenisPelayanan: "Rawat Inap",
    status: "active",
  },
  {
    noSep: "0089123456789012347",
    noKartu: "0001234567892",
    nama: "Budi Prakoso",
    tglLahir: "1990-03-10",
    jenisKelamin: "L",
    noRm: "RJ-015",
    tglSep: "2024-01-12",
    faskes: "RS Harapan Sehat",
    diagnosa: "J06.9 - ISPA",
    kelasRawat: "Kelas 2",
    jenisPelayanan: "Rawat Jalan",
    status: "closed",
  },
];

// Mock referral data
const referralRecords = [
  {
    noRujukan: "0089/RJ/2024/001",
    noKartu: "0001234567893",
    nama: "Dewi Lestari",
    asalFaskes: "Puskesmas Sehat Jaya",
    tujuanFaskes: "RS Harapan Sehat",
    poli: "Penyakit Dalam",
    diagnosa: "E11 - DM Tipe 2",
    tglRujukan: "2024-01-11",
    status: "valid",
  },
  {
    noRujukan: "0089/RJ/2024/002",
    noKartu: "0001234567894",
    nama: "Agus Setiawan",
    asalFaskes: "Puskesmas Maju Bersama",
    tujuanFaskes: "RS Harapan Sehat",
    poli: "Bedah",
    diagnosa: "K40 - Hernia Inguinalis",
    tglRujukan: "2024-01-10",
    status: "used",
  },
];

export default function BPJS() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSepDialog, setShowSepDialog] = useState(false);
  const [showCekPesertaDialog, setShowCekPesertaDialog] = useState(false);
  const [pesertaResult, setPesertaResult] = useState<any>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
      case "valid":
        return "bg-success/10 text-success border-success/20";
      case "closed":
      case "used":
        return "bg-muted text-muted-foreground";
      case "expired":
        return "bg-critical/10 text-critical border-critical/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Aktif";
      case "closed":
        return "Selesai";
      case "valid":
        return "Valid";
      case "used":
        return "Sudah Digunakan";
      case "expired":
        return "Kadaluarsa";
      default:
        return status;
    }
  };

  const handleCekPeserta = () => {
    // Mock peserta check result
    setPesertaResult({
      noKartu: "0001234567895",
      nik: "3201234567890005",
      nama: "Ratna Sari Dewi",
      tglLahir: "1992-07-20",
      jenisKelamin: "Perempuan",
      golDarah: "O",
      alamat: "Jl. Merdeka No. 123, Jakarta Selatan",
      noHp: "081234567895",
      kelasRawat: "Kelas 2",
      jenisPeserta: "PPU - Pekerja",
      statusPeserta: "Aktif",
      faskesTingkat1: "Puskesmas Sehat Jaya",
      statusBayar: "Lunas",
    });
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Shield className="h-8 w-8 text-primary" />
              Bridging BPJS Kesehatan
            </h1>
            <p className="text-muted-foreground mt-1">
              Integrasi V-Claim untuk SEP, Rujukan, dan Validasi Peserta
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-success/10 text-success">
              <Activity className="h-3 w-3 mr-1" />
              Terkoneksi
            </Badge>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-1" />
              Sync
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-4">
          <Dialog open={showCekPesertaDialog} onOpenChange={setShowCekPesertaDialog}>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardContent className="pt-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Cek Peserta</p>
                      <p className="text-xs text-muted-foreground">Validasi kepesertaan BPJS</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Cek Kepesertaan BPJS</DialogTitle>
                <DialogDescription>
                  Masukkan nomor kartu atau NIK untuk validasi
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>No. Kartu BPJS</Label>
                    <Input placeholder="0001234567890" />
                  </div>
                  <div>
                    <Label>NIK</Label>
                    <Input placeholder="3201234567890001" />
                  </div>
                </div>
                <Button onClick={handleCekPeserta} className="w-full">
                  <Search className="mr-2 h-4 w-4" />
                  Cek Kepesertaan
                </Button>

                {pesertaResult && (
                  <div className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Hasil Validasi</h4>
                      <Badge className="bg-success/10 text-success">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Peserta Aktif
                      </Badge>
                    </div>
                    <Separator />
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Nama:</span>
                        <p className="font-medium">{pesertaResult.nama}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">No. Kartu:</span>
                        <p className="font-medium">{pesertaResult.noKartu}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">NIK:</span>
                        <p className="font-medium">{pesertaResult.nik}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Tgl Lahir:</span>
                        <p className="font-medium">{pesertaResult.tglLahir}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Jenis Peserta:</span>
                        <p className="font-medium">{pesertaResult.jenisPeserta}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Kelas Rawat:</span>
                        <p className="font-medium">{pesertaResult.kelasRawat}</p>
                      </div>
                      <div className="col-span-2">
                        <span className="text-muted-foreground">Faskes Tingkat 1:</span>
                        <p className="font-medium">{pesertaResult.faskesTingkat1}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button className="flex-1">
                        <FileText className="mr-2 h-4 w-4" />
                        Buat SEP
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Link2 className="mr-2 h-4 w-4" />
                        Cek Rujukan
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={showSepDialog} onOpenChange={setShowSepDialog}>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardContent className="pt-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium">Buat SEP</p>
                      <p className="text-xs text-muted-foreground">Surat Eligibilitas Peserta</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Buat SEP Baru</DialogTitle>
                <DialogDescription>
                  Surat Eligibilitas Peserta untuk pelayanan BPJS
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>No. Kartu BPJS</Label>
                    <Input placeholder="0001234567890" />
                  </div>
                  <div>
                    <Label>No. Rujukan</Label>
                    <Input placeholder="0089/RJ/2024/XXX" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Jenis Pelayanan</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih jenis" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ri">Rawat Inap</SelectItem>
                        <SelectItem value="rj">Rawat Jalan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Kelas Rawat</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih kelas" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Kelas 1</SelectItem>
                        <SelectItem value="2">Kelas 2</SelectItem>
                        <SelectItem value="3">Kelas 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Poliklinik</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih poli" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pd">Penyakit Dalam</SelectItem>
                        <SelectItem value="jp">Jantung</SelectItem>
                        <SelectItem value="bd">Bedah</SelectItem>
                        <SelectItem value="og">Obgyn</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>DPJP</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih dokter" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dr1">Dr. Budi Santoso, Sp.PD</SelectItem>
                        <SelectItem value="dr2">Dr. Dewi Kartika, Sp.JP</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Diagnosa Awal</Label>
                  <Input placeholder="Cari kode ICD-10..." />
                </div>
                <div>
                  <Label>Catatan</Label>
                  <Input placeholder="Catatan tambahan..." />
                </div>
                <Button className="w-full">
                  <FileText className="mr-2 h-4 w-4" />
                  Generate SEP
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <Link2 className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="font-medium">Cek Rujukan</p>
                  <p className="text-xs text-muted-foreground">Validasi surat rujukan</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="font-medium">Monitoring</p>
                  <p className="text-xs text-muted-foreground">Status klaim & SEP</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="sep" className="space-y-4">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="sep">Daftar SEP</TabsTrigger>
              <TabsTrigger value="rujukan">Rujukan Masuk</TabsTrigger>
              <TabsTrigger value="monitoring">Monitoring Klaim</TabsTrigger>
            </TabsList>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari SEP atau pasien..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 w-64"
              />
            </div>
          </div>

          <TabsContent value="sep" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>SEP Hari Ini</CardTitle>
                <CardDescription>Daftar Surat Eligibilitas Peserta yang dibuat hari ini</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sepRecords.map((sep) => (
                    <div
                      key={sep.noSep}
                      className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex gap-4">
                          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <FileText className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{sep.nama}</p>
                              <Badge variant="outline">{sep.jenisPelayanan}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              No. SEP: {sep.noSep}
                            </p>
                            <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <CreditCard className="h-3 w-3" />
                                {sep.noKartu}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {sep.tglSep}
                              </span>
                              <span>{sep.kelasRawat}</span>
                            </div>
                            <p className="text-xs text-primary mt-1">{sep.diagnosa}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(sep.status)}>
                            {getStatusLabel(sep.status)}
                          </Badge>
                          <div className="mt-2">
                            <Button variant="ghost" size="sm">
                              <FileText className="h-4 w-4 mr-1" />
                              Cetak
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rujukan" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Rujukan Masuk</CardTitle>
                <CardDescription>Daftar rujukan dari faskes tingkat 1</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {referralRecords.map((rujukan) => (
                    <div
                      key={rujukan.noRujukan}
                      className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex gap-4">
                          <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center">
                            <Link2 className="h-6 w-6 text-success" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{rujukan.nama}</p>
                              <Badge variant="outline">{rujukan.poli}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              No. Rujukan: {rujukan.noRujukan}
                            </p>
                            <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Building2 className="h-3 w-3" />
                                {rujukan.asalFaskes}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {rujukan.tglRujukan}
                              </span>
                            </div>
                            <p className="text-xs text-primary mt-1">{rujukan.diagnosa}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(rujukan.status)}>
                            {getStatusLabel(rujukan.status)}
                          </Badge>
                          {rujukan.status === "valid" && (
                            <div className="mt-2">
                              <Button size="sm">
                                <FileText className="h-4 w-4 mr-1" />
                                Buat SEP
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">SEP Aktif</p>
                      <p className="text-2xl font-bold">24</p>
                    </div>
                    <Clock className="h-8 w-8 text-warning" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Klaim Pending</p>
                      <p className="text-2xl font-bold">12</p>
                    </div>
                    <AlertCircle className="h-8 w-8 text-warning" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Klaim Disetujui</p>
                      <p className="text-2xl font-bold text-success">156</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-success" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Status Klaim Terbaru</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Ahmad Suryadi - DHF</p>
                      <p className="text-sm text-muted-foreground">SEP: 0089123456789012345</p>
                    </div>
                    <Badge className="bg-success/10 text-success">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Approved
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Siti Rahayu - CHF</p>
                      <p className="text-sm text-muted-foreground">SEP: 0089123456789012346</p>
                    </div>
                    <Badge className="bg-warning/10 text-warning">
                      <Clock className="h-3 w-3 mr-1" />
                      Pending Review
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Budi Prakoso - ISPA</p>
                      <p className="text-sm text-muted-foreground">SEP: 0089123456789012347</p>
                    </div>
                    <Badge className="bg-success/10 text-success">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Approved
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
