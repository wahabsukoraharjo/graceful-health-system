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
import { Progress } from "@/components/ui/progress";
import {
  Shield,
  Search,
  Plus,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  Upload,
  Download,
  RefreshCw,
  TrendingUp,
  Building2,
  User,
  Calendar,
} from "lucide-react";

// Mock claim data
const claims = [
  {
    id: "CLM-2024-001",
    patientName: "Ahmad Suryadi",
    patientId: "RI-001",
    insuranceType: "BPJS Kesehatan",
    sep: "0089123456789",
    diagnosis: "A91 - Demam Berdarah Dengue",
    inaCbg: "O-4-13-I",
    tarif: 4500000,
    claimAmount: 4200000,
    status: "approved",
    submitDate: "2024-01-10",
    approvedDate: "2024-01-12",
  },
  {
    id: "CLM-2024-002",
    patientName: "Siti Rahayu",
    patientId: "RI-002",
    insuranceType: "BPJS Kesehatan",
    sep: "0089123456790",
    diagnosis: "I50.0 - Gagal Jantung Kongestif",
    inaCbg: "I-4-15-II",
    tarif: 12500000,
    claimAmount: 11800000,
    status: "pending",
    submitDate: "2024-01-11",
    approvedDate: null,
  },
  {
    id: "CLM-2024-003",
    patientName: "Rina Wulandari",
    patientId: "RI-004",
    insuranceType: "BPJS Kesehatan",
    sep: "0089123456791",
    diagnosis: "O82.0 - Sectio Caesaria",
    inaCbg: "O-1-20-I",
    tarif: 8500000,
    claimAmount: 7500000,
    status: "approved",
    submitDate: "2024-01-09",
    approvedDate: "2024-01-11",
  },
  {
    id: "CLM-2024-004",
    patientName: "Budi Prakoso",
    patientId: "RJ-015",
    insuranceType: "Asuransi Swasta",
    insuranceCompany: "Prudential",
    diagnosis: "K35 - Appendicitis Akut",
    tarif: 15000000,
    claimAmount: 12000000,
    status: "review",
    submitDate: "2024-01-08",
    approvedDate: null,
  },
  {
    id: "CLM-2024-005",
    patientName: "Dewi Kartika",
    patientId: "RJ-018",
    insuranceType: "Asuransi Swasta",
    insuranceCompany: "Allianz",
    diagnosis: "J06.9 - ISPA",
    tarif: 450000,
    claimAmount: 350000,
    status: "rejected",
    submitDate: "2024-01-07",
    approvedDate: null,
    rejectionReason: "Dokumen tidak lengkap",
  },
];

const insuranceStats = {
  bpjs: { submitted: 45, approved: 38, pending: 5, rejected: 2 },
  private: { submitted: 12, approved: 8, pending: 3, rejected: 1 },
};

export default function KlaimAsuransi() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showClaimDialog, setShowClaimDialog] = useState(false);

  const filteredClaims = claims.filter((claim) => {
    const matchesSearch =
      claim.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || claim.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-success/10 text-success border-success/20";
      case "pending":
        return "bg-warning/10 text-warning border-warning/20";
      case "review":
        return "bg-primary/10 text-primary border-primary/20";
      case "rejected":
        return "bg-critical/10 text-critical border-critical/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "review":
        return <RefreshCw className="h-4 w-4" />;
      case "rejected":
        return <XCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "approved":
        return "Disetujui";
      case "pending":
        return "Menunggu";
      case "review":
        return "Dalam Review";
      case "rejected":
        return "Ditolak";
      default:
        return status;
    }
  };

  const totalApproved = claims.filter((c) => c.status === "approved").reduce((sum, c) => sum + c.claimAmount, 0);
  const totalPending = claims.filter((c) => c.status === "pending" || c.status === "review").reduce((sum, c) => sum + c.claimAmount, 0);
  const approvalRate = Math.round((insuranceStats.bpjs.approved / insuranceStats.bpjs.submitted) * 100);

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Shield className="h-8 w-8 text-primary" />
              Klaim Asuransi
            </h1>
            <p className="text-muted-foreground mt-1">
              Manajemen klaim BPJS Kesehatan dan asuransi swasta
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Data
            </Button>
            <Dialog open={showClaimDialog} onOpenChange={setShowClaimDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Ajukan Klaim
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Ajukan Klaim Baru</DialogTitle>
                  <DialogDescription>
                    Lengkapi data untuk pengajuan klaim asuransi
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Pasien</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih pasien" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ri-001">Ahmad Suryadi (RI-001)</SelectItem>
                          <SelectItem value="ri-002">Siti Rahayu (RI-002)</SelectItem>
                          <SelectItem value="ri-003">Budi Prakoso (RI-003)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Jenis Asuransi</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih jenis" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bpjs">BPJS Kesehatan</SelectItem>
                          <SelectItem value="prudential">Prudential</SelectItem>
                          <SelectItem value="allianz">Allianz</SelectItem>
                          <SelectItem value="manulife">Manulife</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>No. SEP (BPJS)</Label>
                      <Input placeholder="0089xxxxxxxxx" />
                    </div>
                    <div>
                      <Label>Kode INA-CBG</Label>
                      <Input placeholder="X-X-XX-X" />
                    </div>
                  </div>
                  <div>
                    <Label>Diagnosa (ICD-10)</Label>
                    <Input placeholder="Cari kode ICD-10..." />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Tarif RS</Label>
                      <Input type="number" placeholder="0" />
                    </div>
                    <div>
                      <Label>Klaim yang Diajukan</Label>
                      <Input type="number" placeholder="0" />
                    </div>
                  </div>
                  <div>
                    <Label>Dokumen Pendukung</Label>
                    <div className="border-2 border-dashed rounded-lg p-6 text-center">
                      <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Drag & drop atau klik untuk upload dokumen
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Resume medis, hasil lab, bukti tindakan
                      </p>
                    </div>
                  </div>
                  <Button className="w-full">
                    <FileText className="mr-2 h-4 w-4" />
                    Submit Klaim
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Disetujui</p>
                  <p className="text-2xl font-bold text-success">{formatCurrency(totalApproved)}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Dalam Proses</p>
                  <p className="text-2xl font-bold text-warning">{formatCurrency(totalPending)}</p>
                </div>
                <Clock className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Approval Rate</p>
                  <p className="text-2xl font-bold">{approvalRate}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <Progress value={approvalRate} className="mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Klaim</p>
                  <p className="text-2xl font-bold">{claims.length}</p>
                </div>
                <FileText className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="all" className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <TabsList>
              <TabsTrigger value="all">Semua</TabsTrigger>
              <TabsTrigger value="bpjs">BPJS</TabsTrigger>
              <TabsTrigger value="private">Asuransi Swasta</TabsTrigger>
            </TabsList>
            <div className="flex gap-2">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="approved">Disetujui</SelectItem>
                  <SelectItem value="pending">Menunggu</SelectItem>
                  <SelectItem value="review">Dalam Review</SelectItem>
                  <SelectItem value="rejected">Ditolak</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Cari klaim..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
            </div>
          </div>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {filteredClaims.map((claim) => (
                    <div
                      key={claim.id}
                      className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex gap-4">
                          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                            {claim.insuranceType === "BPJS Kesehatan" ? (
                              <Shield className="h-6 w-6 text-primary" />
                            ) : (
                              <Building2 className="h-6 w-6 text-secondary" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{claim.patientName}</p>
                              <Badge variant="outline">{claim.insuranceType}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {claim.id} • {claim.diagnosis}
                            </p>
                            <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {claim.submitDate}
                              </span>
                              {claim.sep && (
                                <span>SEP: {claim.sep}</span>
                              )}
                              {claim.inaCbg && (
                                <span>INA-CBG: {claim.inaCbg}</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">{formatCurrency(claim.claimAmount)}</p>
                          <Badge className={`mt-1 ${getStatusColor(claim.status)}`}>
                            {getStatusIcon(claim.status)}
                            <span className="ml-1">{getStatusLabel(claim.status)}</span>
                          </Badge>
                          {claim.status === "rejected" && claim.rejectionReason && (
                            <p className="text-xs text-critical mt-1">{claim.rejectionReason}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bpjs" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Statistik BPJS</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Diajukan</span>
                    <span className="font-medium">{insuranceStats.bpjs.submitted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-success">Disetujui</span>
                    <span className="font-medium">{insuranceStats.bpjs.approved}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warning">Pending</span>
                    <span className="font-medium">{insuranceStats.bpjs.pending}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-critical">Ditolak</span>
                    <span className="font-medium">{insuranceStats.bpjs.rejected}</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Top INA-CBG Codes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">O-4-13-I</p>
                      <p className="text-xs text-muted-foreground">Demam Dengue</p>
                    </div>
                    <Badge>12 klaim</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">I-4-15-II</p>
                      <p className="text-xs text-muted-foreground">Gagal Jantung</p>
                    </div>
                    <Badge>8 klaim</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">O-1-20-I</p>
                      <p className="text-xs text-muted-foreground">Sectio Caesaria</p>
                    </div>
                    <Badge>6 klaim</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="private" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Statistik Asuransi Swasta</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Diajukan</span>
                    <span className="font-medium">{insuranceStats.private.submitted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-success">Disetujui</span>
                    <span className="font-medium">{insuranceStats.private.approved}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warning">Pending</span>
                    <span className="font-medium">{insuranceStats.private.pending}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-critical">Ditolak</span>
                    <span className="font-medium">{insuranceStats.private.rejected}</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Partner Asuransi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Prudential</span>
                    <Badge variant="outline">5 klaim aktif</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Allianz</span>
                    <Badge variant="outline">3 klaim aktif</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Manulife</span>
                    <Badge variant="outline">2 klaim aktif</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">AXA Mandiri</span>
                    <Badge variant="outline">2 klaim aktif</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
