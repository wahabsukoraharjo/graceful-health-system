import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  UserPlus,
  Search,
  CreditCard,
  Calendar,
  Phone,
  MapPin,
  User,
  CheckCircle,
} from "lucide-react";
import { toast } from "sonner";

const poliOptions = [
  { value: "umum", label: "Poli Umum" },
  { value: "anak", label: "Poli Anak" },
  { value: "gigi", label: "Poli Gigi" },
  { value: "mata", label: "Poli Mata" },
  { value: "kandungan", label: "Poli Kandungan" },
  { value: "jantung", label: "Poli Jantung" },
  { value: "saraf", label: "Poli Saraf" },
  { value: "kulit", label: "Poli Kulit" },
];

const insuranceOptions = [
  { value: "bpjs", label: "BPJS Kesehatan" },
  { value: "umum", label: "Umum / Pribadi" },
  { value: "asuransi-swasta", label: "Asuransi Swasta" },
];

export default function Pendaftaran() {
  const [searchNIK, setSearchNIK] = useState("");
  const [isPatientFound, setIsPatientFound] = useState(false);

  const handleSearch = () => {
    if (searchNIK.length === 16) {
      setIsPatientFound(true);
      toast.success("Data pasien ditemukan!");
    } else {
      toast.error("NIK harus 16 digit");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Pendaftaran berhasil! Nomor antrean: A-024");
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
            Pendaftaran Pasien
          </h1>
          <p className="text-muted-foreground">
            Daftarkan pasien baru atau cari pasien yang sudah terdaftar
          </p>
        </div>

        <Tabs defaultValue="baru" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="baru">Pasien Baru</TabsTrigger>
            <TabsTrigger value="lama">Pasien Lama</TabsTrigger>
          </TabsList>

          <TabsContent value="baru" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Form Pendaftaran */}
              <div className="medical-card p-6 lg:col-span-2">
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-xl bg-primary/10 p-2">
                    <UserPlus className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      Data Pasien Baru
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Lengkapi form di bawah ini
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* NIK & Nama */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="nik">NIK</Label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="nik"
                          placeholder="16 digit NIK"
                          className="pl-10"
                          maxLength={16}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nama">Nama Lengkap</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="nama"
                          placeholder="Sesuai KTP"
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  {/* TTL & Jenis Kelamin */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="tanggal-lahir">Tanggal Lahir</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="tanggal-lahir"
                          type="date"
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="jenis-kelamin">Jenis Kelamin</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih jenis kelamin" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="L">Laki-laki</SelectItem>
                          <SelectItem value="P">Perempuan</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Telepon & Alamat */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="telepon">No. Telepon</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="telepon"
                          placeholder="08xxxxxxxxxx"
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="alamat">Alamat</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="alamat"
                          placeholder="Alamat lengkap"
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Poli & Jaminan */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="poli">Pilih Poli</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih poli tujuan" />
                        </SelectTrigger>
                        <SelectContent>
                          {poliOptions.map((poli) => (
                            <SelectItem key={poli.value} value={poli.value}>
                              {poli.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="jaminan">Jenis Jaminan</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih jaminan" />
                        </SelectTrigger>
                        <SelectContent>
                          {insuranceOptions.map((ins) => (
                            <SelectItem key={ins.value} value={ins.value}>
                              {ins.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button type="submit" variant="medical" size="lg" className="w-full">
                    <UserPlus className="mr-2 h-5 w-5" />
                    Daftarkan Pasien
                  </Button>
                </form>
              </div>

              {/* Info Card */}
              <div className="space-y-4">
                <div className="medical-card p-6">
                  <h3 className="mb-4 font-semibold text-foreground">
                    Informasi Pendaftaran
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-success" />
                      <span className="text-muted-foreground">
                        Siapkan KTP/NIK pasien
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-success" />
                      <span className="text-muted-foreground">
                        Kartu BPJS jika menggunakan
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-success" />
                      <span className="text-muted-foreground">
                        Surat rujukan (jika ada)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="medical-card p-6 gradient-primary text-primary-foreground">
                  <h3 className="mb-2 font-semibold">Jam Operasional</h3>
                  <div className="space-y-1 text-sm text-primary-foreground/90">
                    <p>Senin - Jumat: 07:00 - 21:00</p>
                    <p>Sabtu: 07:00 - 14:00</p>
                    <p>Minggu & Libur: IGD 24 Jam</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="lama" className="space-y-6">
            <div className="medical-card p-6">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-foreground">
                  Cari Pasien Terdaftar
                </h2>
                <p className="text-sm text-muted-foreground">
                  Masukkan NIK atau No. Rekam Medis
                </p>
              </div>

              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Masukkan NIK (16 digit)"
                    className="pl-10"
                    value={searchNIK}
                    onChange={(e) => setSearchNIK(e.target.value)}
                    maxLength={16}
                  />
                </div>
                <Button onClick={handleSearch}>
                  <Search className="mr-2 h-4 w-4" />
                  Cari
                </Button>
              </div>

              {isPatientFound && (
                <div className="mt-6 animate-slide-up rounded-lg border border-success/30 bg-success/5 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">
                          Ahmad Suryadi
                        </h3>
                        <Badge variant="outline" className="bg-success/10 text-success">
                          Ditemukan
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        MR-2024-001234 | NIK: 3201XXXXXXXXXXXX
                      </p>
                      <div className="mt-2 text-sm text-muted-foreground">
                        <p>Laki-laki, 45 tahun</p>
                        <p>BPJS Kesehatan: 00012345678</p>
                      </div>
                    </div>
                    <Button variant="medical">
                      Daftarkan Kunjungan
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
