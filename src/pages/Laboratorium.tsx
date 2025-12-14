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
import { Checkbox } from "@/components/ui/checkbox";
import {
  FlaskConical,
  Search,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Printer,
  Eye,
  TestTube,
  Microscope,
  Activity,
} from "lucide-react";

// Mock lab orders
const labOrders = [
  {
    id: "LAB-001",
    patientName: "Ahmad Suryadi",
    patientId: "RI-001",
    orderDate: "2024-01-12 08:30",
    doctor: "Dr. Budi Santoso, Sp.PD",
    tests: ["Darah Lengkap", "Trombosit Serial", "NS1 Antigen"],
    status: "completed",
    priority: "cito",
    results: {
      hemoglobin: { value: "14.2", unit: "g/dL", normal: "13.0-17.0", flag: "normal" },
      leukosit: { value: "4500", unit: "/µL", normal: "4000-11000", flag: "normal" },
      trombosit: { value: "95000", unit: "/µL", normal: "150000-400000", flag: "low" },
      hematokrit: { value: "42", unit: "%", normal: "40-54", flag: "normal" },
    },
  },
  {
    id: "LAB-002",
    patientName: "Siti Rahayu",
    patientId: "RI-002",
    orderDate: "2024-01-12 09:15",
    doctor: "Dr. Dewi Kartika, Sp.JP",
    tests: ["Troponin I", "CK-MB", "BNP"],
    status: "in-progress",
    priority: "cito",
  },
  {
    id: "LAB-003",
    patientName: "Budi Prakoso",
    patientId: "RI-003",
    orderDate: "2024-01-12 10:00",
    doctor: "Dr. Andi Wijaya, Sp.B",
    tests: ["Darah Lengkap", "Ureum", "Kreatinin"],
    status: "pending",
    priority: "normal",
  },
  {
    id: "LAB-004",
    patientName: "Rina Wulandari",
    patientId: "RI-004",
    orderDate: "2024-01-12 07:45",
    doctor: "Dr. Maya Indah, Sp.OG",
    tests: ["Hemoglobin", "Golongan Darah", "Rhesus"],
    status: "completed",
    priority: "normal",
    results: {
      hemoglobin: { value: "11.8", unit: "g/dL", normal: "12.0-16.0", flag: "low" },
      golonganDarah: { value: "O", unit: "", normal: "-", flag: "normal" },
      rhesus: { value: "Positif", unit: "", normal: "-", flag: "normal" },
    },
  },
];

const testCategories = [
  {
    name: "Hematologi",
    tests: ["Darah Lengkap", "Trombosit Serial", "LED", "Diff Count", "Golongan Darah", "Rhesus"],
  },
  {
    name: "Kimia Klinik",
    tests: ["GDS", "GDP", "HbA1c", "Ureum", "Kreatinin", "SGOT", "SGPT", "Kolesterol Total", "Trigliserida"],
  },
  {
    name: "Serologi",
    tests: ["Widal", "NS1 Antigen", "Anti Dengue IgG/IgM", "HBsAg", "Anti HCV", "Anti HIV"],
  },
  {
    name: "Cardiac Marker",
    tests: ["Troponin I", "Troponin T", "CK-MB", "BNP", "NT-proBNP"],
  },
  {
    name: "Urinalisis",
    tests: ["Urine Lengkap", "Sedimen Urine", "Kultur Urine"],
  },
];

export default function Laboratorium() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<typeof labOrders[0] | null>(null);
  const [showOrderDialog, setShowOrderDialog] = useState(false);
  const [selectedTests, setSelectedTests] = useState<string[]>([]);

  const filteredOrders = labOrders.filter(
    (order) =>
      order.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-success/10 text-success border-success/20";
      case "in-progress":
        return "bg-warning/10 text-warning border-warning/20";
      case "pending":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />;
      case "in-progress":
        return <Clock className="h-4 w-4" />;
      case "pending":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return "Selesai";
      case "in-progress":
        return "Diproses";
      case "pending":
        return "Menunggu";
      default:
        return status;
    }
  };

  const getFlagColor = (flag: string) => {
    switch (flag) {
      case "high":
        return "text-critical font-medium";
      case "low":
        return "text-warning font-medium";
      default:
        return "text-foreground";
    }
  };

  const toggleTest = (test: string) => {
    setSelectedTests((prev) =>
      prev.includes(test) ? prev.filter((t) => t !== test) : [...prev, test]
    );
  };

  const pendingCount = labOrders.filter((o) => o.status === "pending").length;
  const inProgressCount = labOrders.filter((o) => o.status === "in-progress").length;
  const completedCount = labOrders.filter((o) => o.status === "completed").length;

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <FlaskConical className="h-8 w-8 text-primary" />
              Laboratorium
            </h1>
            <p className="text-muted-foreground mt-1">
              Manajemen pemeriksaan laboratorium dan hasil tes
            </p>
          </div>
          <Dialog open={showOrderDialog} onOpenChange={setShowOrderDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Order Pemeriksaan
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Order Pemeriksaan Lab</DialogTitle>
                <DialogDescription>
                  Pilih pemeriksaan laboratorium yang dibutuhkan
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
                    <Label>Prioritas</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih prioritas" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="cito">CITO (Segera)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  {testCategories.map((category) => (
                    <div key={category.name}>
                      <h4 className="font-medium mb-2 text-primary">{category.name}</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {category.tests.map((test) => (
                          <div key={test} className="flex items-center space-x-2">
                            <Checkbox
                              id={test}
                              checked={selectedTests.includes(test)}
                              onCheckedChange={() => toggleTest(test)}
                            />
                            <label htmlFor={test} className="text-sm cursor-pointer">
                              {test}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {selectedTests.length > 0 && (
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm font-medium mb-2">Pemeriksaan Dipilih:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedTests.map((test) => (
                        <Badge key={test} variant="secondary">
                          {test}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <Button className="w-full" disabled={selectedTests.length === 0}>
                  <TestTube className="mr-2 h-4 w-4" />
                  Kirim Order ({selectedTests.length} tes)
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
                  <p className="text-sm text-muted-foreground">Menunggu</p>
                  <p className="text-2xl font-bold">{pendingCount}</p>
                </div>
                <AlertCircle className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Diproses</p>
                  <p className="text-2xl font-bold">{inProgressCount}</p>
                </div>
                <Clock className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Selesai Hari Ini</p>
                  <p className="text-2xl font-bold">{completedCount}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Order</p>
                  <p className="text-2xl font-bold">{labOrders.length}</p>
                </div>
                <Microscope className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="orders" className="space-y-4">
          <TabsList>
            <TabsTrigger value="orders">Daftar Order</TabsTrigger>
            <TabsTrigger value="results">Hasil Pemeriksaan</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle>Order Pemeriksaan</CardTitle>
                  <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Cari pasien..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <TestTube className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{order.patientName}</p>
                            <span className="text-sm text-muted-foreground">({order.patientId})</span>
                            {order.priority === "cito" && (
                              <Badge className="bg-critical/10 text-critical">CITO</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{order.tests.join(", ")}</p>
                          <p className="text-xs text-muted-foreground">{order.orderDate} • {order.doctor}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusColor(order.status)}>
                          {getStatusIcon(order.status)}
                          <span className="ml-1">{getStatusLabel(order.status)}</span>
                        </Badge>
                        {order.status === "completed" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedOrder(order)}
                          >
                            <Eye className="mr-1 h-4 w-4" />
                            Lihat Hasil
                          </Button>
                        )}
                        {order.status === "pending" && (
                          <Button variant="outline" size="sm">
                            <Activity className="mr-1 h-4 w-4" />
                            Proses
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results" className="space-y-4">
            {selectedOrder && selectedOrder.results ? (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Hasil Pemeriksaan Laboratorium</CardTitle>
                      <CardDescription>
                        {selectedOrder.patientName} ({selectedOrder.patientId}) - {selectedOrder.orderDate}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Printer className="mr-1 h-4 w-4" />
                        Cetak
                      </Button>
                      <Button variant="outline" size="sm">
                        <FileText className="mr-1 h-4 w-4" />
                        PDF
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium">Parameter</th>
                          <th className="px-4 py-3 text-left text-sm font-medium">Hasil</th>
                          <th className="px-4 py-3 text-left text-sm font-medium">Satuan</th>
                          <th className="px-4 py-3 text-left text-sm font-medium">Nilai Normal</th>
                          <th className="px-4 py-3 text-left text-sm font-medium">Keterangan</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {Object.entries(selectedOrder.results).map(([key, data]) => (
                          <tr key={key}>
                            <td className="px-4 py-3 text-sm capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </td>
                            <td className={`px-4 py-3 text-sm ${getFlagColor(data.flag)}`}>
                              {data.value}
                            </td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">{data.unit}</td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">{data.normal}</td>
                            <td className="px-4 py-3 text-sm">
                              {data.flag === "high" && (
                                <Badge className="bg-critical/10 text-critical">Tinggi</Badge>
                              )}
                              {data.flag === "low" && (
                                <Badge className="bg-warning/10 text-warning">Rendah</Badge>
                              )}
                              {data.flag === "normal" && (
                                <Badge className="bg-success/10 text-success">Normal</Badge>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <FlaskConical className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Pilih order yang sudah selesai untuk melihat hasil pemeriksaan
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
