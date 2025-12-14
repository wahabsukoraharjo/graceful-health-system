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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  UserCog,
  Search,
  Plus,
  Users,
  Stethoscope,
  User,
  Calendar,
  Clock,
  Phone,
  Mail,
  Building,
  Award,
  FileText,
  Edit,
  CalendarDays,
} from "lucide-react";

// Mock employee data
const employees = [
  {
    id: "EMP-001",
    name: "Dr. Budi Santoso, Sp.PD",
    role: "Dokter Spesialis",
    department: "Penyakit Dalam",
    sip: "446/SIP/2020/DKK",
    str: "31.2.1.324.1.20.012345",
    status: "active",
    phone: "081234567890",
    email: "budi.santoso@rs.id",
    joinDate: "2020-01-15",
    schedule: "Senin-Jumat 08:00-14:00",
  },
  {
    id: "EMP-002",
    name: "Dr. Dewi Kartika, Sp.JP",
    role: "Dokter Spesialis",
    department: "Jantung",
    sip: "447/SIP/2019/DKK",
    str: "31.2.1.324.1.19.012346",
    status: "active",
    phone: "081234567891",
    email: "dewi.kartika@rs.id",
    joinDate: "2019-03-20",
    schedule: "Senin-Kamis 10:00-16:00",
  },
  {
    id: "EMP-003",
    name: "Ns. Ani Susanti, S.Kep",
    role: "Perawat",
    department: "Rawat Inap",
    sip: "123/SIP/2021/DKK",
    str: "31.3.2.324.1.21.098765",
    status: "active",
    phone: "081234567892",
    email: "ani.susanti@rs.id",
    joinDate: "2021-06-01",
    schedule: "Shift",
  },
  {
    id: "EMP-004",
    name: "Dr. Maya Indah, Sp.OG",
    role: "Dokter Spesialis",
    department: "Obgyn",
    sip: "449/SIP/2018/DKK",
    str: "31.2.1.324.1.18.012348",
    status: "cuti",
    phone: "081234567893",
    email: "maya.indah@rs.id",
    joinDate: "2018-09-10",
    schedule: "Selasa-Sabtu 08:00-14:00",
  },
  {
    id: "EMP-005",
    name: "Apt. Rini Wulandari, S.Farm",
    role: "Apoteker",
    department: "Farmasi",
    sip: "550/SIP/2020/DKK",
    str: "31.4.1.324.1.20.054321",
    status: "active",
    phone: "081234567894",
    email: "rini.wulandari@rs.id",
    joinDate: "2020-04-15",
    schedule: "Senin-Jumat 07:00-15:00",
  },
];

const todaySchedule = [
  { time: "08:00", name: "Dr. Budi Santoso, Sp.PD", location: "Poli Penyakit Dalam", status: "hadir" },
  { time: "08:00", name: "Ns. Ani Susanti, S.Kep", location: "Rawat Inap Lt.3", status: "hadir" },
  { time: "08:00", name: "Apt. Rini Wulandari, S.Farm", location: "Farmasi", status: "hadir" },
  { time: "10:00", name: "Dr. Dewi Kartika, Sp.JP", location: "Poli Jantung", status: "belum" },
  { time: "14:00", name: "Ns. Bambang S., S.Kep", location: "Rawat Inap Lt.2", status: "belum" },
];

const shiftSchedule = [
  { shift: "Pagi (07:00-14:00)", nurses: 8, doctors: 5 },
  { shift: "Siang (14:00-21:00)", nurses: 6, doctors: 3 },
  { shift: "Malam (21:00-07:00)", nurses: 4, doctors: 2 },
];

export default function SDM() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<typeof employees[0] | null>(null);

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = filterDepartment === "all" || emp.department === filterDepartment;
    return matchesSearch && matchesDept;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-success/10 text-success border-success/20";
      case "cuti":
        return "bg-warning/10 text-warning border-warning/20";
      case "inactive":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Aktif";
      case "cuti":
        return "Cuti";
      case "inactive":
        return "Tidak Aktif";
      default:
        return status;
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "Dokter Spesialis":
      case "Dokter Umum":
        return <Stethoscope className="h-4 w-4" />;
      case "Perawat":
        return <User className="h-4 w-4" />;
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  const doctorCount = employees.filter((e) => e.role.includes("Dokter")).length;
  const nurseCount = employees.filter((e) => e.role === "Perawat").length;
  const activeCount = employees.filter((e) => e.status === "active").length;

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <UserCog className="h-8 w-8 text-primary" />
              SDM & Kepegawaian
            </h1>
            <p className="text-muted-foreground mt-1">
              Manajemen karyawan, jadwal dokter, dan shift perawat
            </p>
          </div>
          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Tambah Karyawan
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Tambah Karyawan Baru</DialogTitle>
                <DialogDescription>
                  Masukkan data karyawan baru
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Nama Lengkap</Label>
                    <Input placeholder="Nama lengkap dengan gelar" />
                  </div>
                  <div>
                    <Label>Jabatan</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih jabatan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dokter-spesialis">Dokter Spesialis</SelectItem>
                        <SelectItem value="dokter-umum">Dokter Umum</SelectItem>
                        <SelectItem value="perawat">Perawat</SelectItem>
                        <SelectItem value="bidan">Bidan</SelectItem>
                        <SelectItem value="apoteker">Apoteker</SelectItem>
                        <SelectItem value="analis">Analis Lab</SelectItem>
                        <SelectItem value="admin">Administrasi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Departemen</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih departemen" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="penyakit-dalam">Penyakit Dalam</SelectItem>
                        <SelectItem value="jantung">Jantung</SelectItem>
                        <SelectItem value="bedah">Bedah</SelectItem>
                        <SelectItem value="obgyn">Obgyn</SelectItem>
                        <SelectItem value="anak">Anak</SelectItem>
                        <SelectItem value="rawat-inap">Rawat Inap</SelectItem>
                        <SelectItem value="igd">IGD</SelectItem>
                        <SelectItem value="farmasi">Farmasi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Tanggal Bergabung</Label>
                    <Input type="date" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>No. SIP</Label>
                    <Input placeholder="Surat Izin Praktik" />
                  </div>
                  <div>
                    <Label>No. STR</Label>
                    <Input placeholder="Surat Tanda Registrasi" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>No. Telepon</Label>
                    <Input placeholder="08xxxxxxxxxx" />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input type="email" placeholder="email@rs.id" />
                  </div>
                </div>
                <Button className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Simpan Data Karyawan
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Karyawan</p>
                  <p className="text-2xl font-bold">{employees.length}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Dokter</p>
                  <p className="text-2xl font-bold">{doctorCount}</p>
                </div>
                <Stethoscope className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Perawat</p>
                  <p className="text-2xl font-bold">{nurseCount}</p>
                </div>
                <User className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Aktif Hari Ini</p>
                  <p className="text-2xl font-bold text-success">{activeCount}</p>
                </div>
                <Clock className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="employees" className="space-y-4">
          <TabsList>
            <TabsTrigger value="employees">Data Karyawan</TabsTrigger>
            <TabsTrigger value="schedule">Jadwal Hari Ini</TabsTrigger>
            <TabsTrigger value="shift">Pengaturan Shift</TabsTrigger>
          </TabsList>

          <TabsContent value="employees" className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle>Daftar Karyawan</CardTitle>
                  <div className="flex gap-2">
                    <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Departemen" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Semua</SelectItem>
                        <SelectItem value="Penyakit Dalam">Penyakit Dalam</SelectItem>
                        <SelectItem value="Jantung">Jantung</SelectItem>
                        <SelectItem value="Obgyn">Obgyn</SelectItem>
                        <SelectItem value="Rawat Inap">Rawat Inap</SelectItem>
                        <SelectItem value="Farmasi">Farmasi</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Cari karyawan..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9 w-64"
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredEmployees.map((emp) => (
                    <div
                      key={emp.id}
                      className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedEmployee(emp)}
                    >
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {emp.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">{emp.name}</p>
                            <Badge className={getStatusColor(emp.status)}>
                              {getStatusLabel(emp.status)}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            {getRoleIcon(emp.role)}
                            <span>{emp.role}</span>
                            <span>•</span>
                            <span>{emp.department}</span>
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {emp.phone}
                            </span>
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {emp.email}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Employee Detail Dialog */}
            <Dialog open={!!selectedEmployee} onOpenChange={() => setSelectedEmployee(null)}>
              <DialogContent className="max-w-2xl">
                {selectedEmployee && (
                  <>
                    <DialogHeader>
                      <DialogTitle>Detail Karyawan</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-16 w-16">
                          <AvatarFallback className="bg-primary/10 text-primary text-xl">
                            {selectedEmployee.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-lg font-semibold">{selectedEmployee.name}</h3>
                          <p className="text-muted-foreground">{selectedEmployee.role}</p>
                          <Badge className={`mt-1 ${getStatusColor(selectedEmployee.status)}`}>
                            {getStatusLabel(selectedEmployee.status)}
                          </Badge>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Departemen:</span>
                            <span className="text-sm font-medium">{selectedEmployee.department}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Award className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">No. SIP:</span>
                            <span className="text-sm font-medium">{selectedEmployee.sip}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">No. STR:</span>
                            <span className="text-sm font-medium">{selectedEmployee.str}</span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Telepon:</span>
                            <span className="text-sm font-medium">{selectedEmployee.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Email:</span>
                            <span className="text-sm font-medium">{selectedEmployee.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Bergabung:</span>
                            <span className="text-sm font-medium">{selectedEmployee.joinDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Jadwal:</span>
                        <span className="text-sm font-medium">{selectedEmployee.schedule}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button className="flex-1">
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Data
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <CalendarDays className="mr-2 h-4 w-4" />
                          Lihat Jadwal
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </DialogContent>
            </Dialog>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Jadwal Hari Ini</CardTitle>
                <CardDescription>Senin, 15 Januari 2024</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {todaySchedule.map((schedule, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-center min-w-16">
                          <p className="text-lg font-bold">{schedule.time}</p>
                        </div>
                        <div>
                          <p className="font-medium">{schedule.name}</p>
                          <p className="text-sm text-muted-foreground">{schedule.location}</p>
                        </div>
                      </div>
                      <Badge
                        className={
                          schedule.status === "hadir"
                            ? "bg-success/10 text-success"
                            : "bg-muted text-muted-foreground"
                        }
                      >
                        {schedule.status === "hadir" ? "Hadir" : "Belum Hadir"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="shift" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              {shiftSchedule.map((shift, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle className="text-lg">{shift.shift}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Perawat</span>
                      <Badge variant="outline">{shift.nurses} orang</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Dokter Jaga</span>
                      <Badge variant="outline">{shift.doctors} orang</Badge>
                    </div>
                    <Button variant="outline" className="w-full">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Shift
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
