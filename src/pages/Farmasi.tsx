import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  Pill,
  Search,
  CheckCircle,
  Clock,
  AlertTriangle,
  Package,
  TrendingDown,
  Calendar,
  User,
} from "lucide-react";
import { toast } from "sonner";

interface Prescription {
  id: string;
  patientName: string;
  mrn: string;
  doctor: string;
  timestamp: string;
  status: "pending" | "processing" | "ready" | "dispensed";
  items: {
    name: string;
    dosage: string;
    quantity: string;
    instruction: string;
  }[];
}

interface StockItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  expiryDate: string;
  batchNumber: string;
}

const prescriptions: Prescription[] = [
  {
    id: "RX-001",
    patientName: "Ahmad Suryadi",
    mrn: "MR-2024-001234",
    doctor: "Dr. Budi Santoso",
    timestamp: "09:30",
    status: "pending",
    items: [
      {
        name: "Amoxicillin 500mg",
        dosage: "3x1",
        quantity: "15 kapsul",
        instruction: "Sesudah makan",
      },
      {
        name: "Paracetamol 500mg",
        dosage: "3x1",
        quantity: "10 tablet",
        instruction: "Jika demam",
      },
    ],
  },
  {
    id: "RX-002",
    patientName: "Siti Rahayu",
    mrn: "MR-2024-001235",
    doctor: "Dr. Rina Kartika",
    timestamp: "09:45",
    status: "processing",
    items: [
      {
        name: "Omeprazole 20mg",
        dosage: "1x1",
        quantity: "14 kapsul",
        instruction: "Sebelum makan pagi",
      },
      {
        name: "Antasida",
        dosage: "3x1",
        quantity: "20 tablet",
        instruction: "Sebelum makan",
      },
    ],
  },
  {
    id: "RX-003",
    patientName: "Bambang Sutrisno",
    mrn: "MR-2024-001236",
    doctor: "Dr. Ahmad Fadli",
    timestamp: "10:00",
    status: "ready",
    items: [
      {
        name: "Amlodipine 5mg",
        dosage: "1x1",
        quantity: "30 tablet",
        instruction: "Pagi hari",
      },
    ],
  },
];

const stockItems: StockItem[] = [
  {
    id: "1",
    name: "Amoxicillin 500mg",
    category: "Antibiotik",
    stock: 150,
    minStock: 100,
    unit: "kapsul",
    expiryDate: "2025-06-15",
    batchNumber: "AMX-2024-001",
  },
  {
    id: "2",
    name: "Paracetamol 500mg",
    category: "Analgesik",
    stock: 45,
    minStock: 100,
    unit: "tablet",
    expiryDate: "2025-03-20",
    batchNumber: "PCT-2024-015",
  },
  {
    id: "3",
    name: "Omeprazole 20mg",
    category: "Antasida",
    stock: 80,
    minStock: 50,
    unit: "kapsul",
    expiryDate: "2024-12-30",
    batchNumber: "OMP-2024-008",
  },
  {
    id: "4",
    name: "Amlodipine 5mg",
    category: "Antihipertensi",
    stock: 200,
    minStock: 100,
    unit: "tablet",
    expiryDate: "2025-08-10",
    batchNumber: "AML-2024-022",
  },
  {
    id: "5",
    name: "Metformin 500mg",
    category: "Antidiabetes",
    stock: 25,
    minStock: 100,
    unit: "tablet",
    expiryDate: "2024-11-15",
    batchNumber: "MTF-2024-003",
  },
];

const statusConfig = {
  pending: { label: "Menunggu", class: "bg-warning/10 text-warning", icon: Clock },
  processing: { label: "Diproses", class: "bg-info/10 text-info", icon: Pill },
  ready: { label: "Siap Ambil", class: "bg-success/10 text-success", icon: CheckCircle },
  dispensed: { label: "Sudah Diambil", class: "bg-muted text-muted-foreground", icon: CheckCircle },
};

export default function Farmasi() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleProcess = (id: string) => {
    toast.success(`Resep ${id} sedang diproses!`);
  };

  const handleComplete = (id: string) => {
    toast.success(`Resep ${id} siap diambil!`);
  };

  const lowStockItems = stockItems.filter((item) => item.stock < item.minStock);
  const nearExpiryItems = stockItems.filter((item) => {
    const expiry = new Date(item.expiryDate);
    const today = new Date();
    const diffDays = Math.ceil(
      (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
    return diffDays < 90;
  });

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
            Instalasi Farmasi
          </h1>
          <p className="text-muted-foreground">
            Manajemen resep elektronik dan stok obat
          </p>
        </div>

        {/* Alert Cards */}
        {(lowStockItems.length > 0 || nearExpiryItems.length > 0) && (
          <div className="grid gap-4 sm:grid-cols-2">
            {lowStockItems.length > 0 && (
              <div className="medical-card border-l-4 border-l-warning p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-warning/10 p-2">
                    <TrendingDown className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      Stok Menipis
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {lowStockItems.length} item di bawah safety stock
                    </p>
                  </div>
                </div>
              </div>
            )}
            {nearExpiryItems.length > 0 && (
              <div className="medical-card border-l-4 border-l-critical p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-critical/10 p-2">
                    <Calendar className="h-5 w-5 text-critical" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      Mendekati Kadaluarsa
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {nearExpiryItems.length} item &lt; 90 hari
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <Tabs defaultValue="prescriptions" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="prescriptions">
              <Pill className="mr-2 h-4 w-4" />
              E-Resep
            </TabsTrigger>
            <TabsTrigger value="stock">
              <Package className="mr-2 h-4 w-4" />
              Stok Obat
            </TabsTrigger>
          </TabsList>

          <TabsContent value="prescriptions" className="space-y-4">
            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-4">
              <div className="medical-card p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-warning/10 p-2">
                    <Clock className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {prescriptions.filter((p) => p.status === "pending").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Menunggu</p>
                  </div>
                </div>
              </div>
              <div className="medical-card p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-info/10 p-2">
                    <Pill className="h-5 w-5 text-info" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {prescriptions.filter((p) => p.status === "processing").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Diproses</p>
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
                      {prescriptions.filter((p) => p.status === "ready").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Siap Ambil</p>
                  </div>
                </div>
              </div>
              <div className="medical-card p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-muted p-2">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">24</p>
                    <p className="text-sm text-muted-foreground">Hari Ini</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Prescription List */}
            <div className="space-y-4">
              {prescriptions.map((rx, index) => {
                const StatusIcon = statusConfig[rx.status].icon;
                return (
                  <div
                    key={rx.id}
                    className="medical-card overflow-hidden animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-center justify-between border-b border-border bg-muted/30 p-4">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="font-mono">
                          {rx.id}
                        </Badge>
                        <span className="font-semibold text-foreground">
                          {rx.patientName}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {rx.mrn}
                        </span>
                      </div>
                      <Badge className={statusConfig[rx.status].class}>
                        <StatusIcon className="mr-1 h-3 w-3" />
                        {statusConfig[rx.status].label}
                      </Badge>
                    </div>
                    <div className="p-4">
                      <div className="mb-4 text-sm text-muted-foreground">
                        <span>{rx.doctor}</span>
                        <span className="mx-2">•</span>
                        <span>{rx.timestamp}</span>
                      </div>
                      <div className="space-y-2">
                        {rx.items.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between rounded-lg bg-muted/30 p-3"
                          >
                            <div>
                              <p className="font-medium text-foreground">
                                {item.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {item.dosage} • {item.instruction}
                              </p>
                            </div>
                            <Badge variant="secondary">{item.quantity}</Badge>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 flex gap-2">
                        {rx.status === "pending" && (
                          <Button onClick={() => handleProcess(rx.id)}>
                            Proses Resep
                          </Button>
                        )}
                        {rx.status === "processing" && (
                          <Button
                            variant="success"
                            onClick={() => handleComplete(rx.id)}
                          >
                            Selesai & Siap Ambil
                          </Button>
                        )}
                        {rx.status === "ready" && (
                          <Button variant="outline">Konfirmasi Pengambilan</Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="stock" className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari nama obat..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Stock Table */}
            <div className="medical-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="p-4 text-left text-sm font-semibold text-foreground">
                        Nama Obat
                      </th>
                      <th className="p-4 text-left text-sm font-semibold text-foreground">
                        Kategori
                      </th>
                      <th className="p-4 text-center text-sm font-semibold text-foreground">
                        Stok
                      </th>
                      <th className="p-4 text-left text-sm font-semibold text-foreground">
                        Batch
                      </th>
                      <th className="p-4 text-left text-sm font-semibold text-foreground">
                        Kadaluarsa
                      </th>
                      <th className="p-4 text-left text-sm font-semibold text-foreground">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {stockItems.map((item, index) => {
                      const isLowStock = item.stock < item.minStock;
                      const expiry = new Date(item.expiryDate);
                      const today = new Date();
                      const diffDays = Math.ceil(
                        (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                      );
                      const isNearExpiry = diffDays < 90;

                      return (
                        <tr
                          key={item.id}
                          className="animate-fade-in hover:bg-muted/30"
                          style={{ animationDelay: `${index * 30}ms` }}
                        >
                          <td className="p-4">
                            <p className="font-medium text-foreground">
                              {item.name}
                            </p>
                          </td>
                          <td className="p-4">
                            <Badge variant="secondary">{item.category}</Badge>
                          </td>
                          <td className="p-4 text-center">
                            <span
                              className={cn(
                                "font-bold",
                                isLowStock ? "text-critical" : "text-foreground"
                              )}
                            >
                              {item.stock}
                            </span>
                            <span className="text-muted-foreground">
                              {" "}
                              {item.unit}
                            </span>
                          </td>
                          <td className="p-4 font-mono text-sm text-muted-foreground">
                            {item.batchNumber}
                          </td>
                          <td className="p-4">
                            <span
                              className={cn(
                                "text-sm",
                                isNearExpiry
                                  ? "text-critical font-medium"
                                  : "text-muted-foreground"
                              )}
                            >
                              {item.expiryDate}
                            </span>
                          </td>
                          <td className="p-4">
                            {isLowStock && (
                              <Badge className="bg-warning/10 text-warning">
                                <TrendingDown className="mr-1 h-3 w-3" />
                                Stok Rendah
                              </Badge>
                            )}
                            {isNearExpiry && !isLowStock && (
                              <Badge className="bg-critical/10 text-critical">
                                <AlertTriangle className="mr-1 h-3 w-3" />
                                Exp &lt; 90 hari
                              </Badge>
                            )}
                            {!isLowStock && !isNearExpiry && (
                              <Badge className="bg-success/10 text-success">
                                <CheckCircle className="mr-1 h-3 w-3" />
                                Normal
                              </Badge>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
