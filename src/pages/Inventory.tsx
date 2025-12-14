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
  Package,
  Search,
  Plus,
  AlertTriangle,
  CheckCircle,
  TrendingDown,
  TrendingUp,
  Box,
  Pill,
  Syringe,
  Stethoscope,
  Calendar,
  BarChart3,
  Download,
  Upload,
  RefreshCw,
} from "lucide-react";

// Mock inventory data
const inventoryItems = [
  {
    id: "INV-001",
    name: "Paracetamol 500mg",
    category: "Obat",
    unit: "Tablet",
    stock: 2500,
    minStock: 500,
    maxStock: 5000,
    price: 2500,
    supplier: "PT. Kimia Farma",
    batchNo: "PCM-2024-001",
    expiryDate: "2025-06-15",
    status: "normal",
  },
  {
    id: "INV-002",
    name: "Infus RL 500ml",
    category: "Cairan Infus",
    unit: "Botol",
    stock: 150,
    minStock: 200,
    maxStock: 1000,
    price: 25000,
    supplier: "PT. Otsuka",
    batchNo: "RL-2024-012",
    expiryDate: "2024-12-30",
    status: "low",
  },
  {
    id: "INV-003",
    name: "Masker N95",
    category: "APD",
    unit: "Pcs",
    stock: 45,
    minStock: 100,
    maxStock: 500,
    price: 35000,
    supplier: "PT. Medical Supplies",
    batchNo: "N95-2024-005",
    expiryDate: "2026-01-01",
    status: "critical",
  },
  {
    id: "INV-004",
    name: "Sarung Tangan Latex M",
    category: "APD",
    unit: "Box",
    stock: 85,
    minStock: 50,
    maxStock: 200,
    price: 85000,
    supplier: "PT. Medical Supplies",
    batchNo: "GLV-2024-022",
    expiryDate: "2025-08-20",
    status: "normal",
  },
  {
    id: "INV-005",
    name: "Amoxicillin 500mg",
    category: "Obat",
    unit: "Kapsul",
    stock: 1200,
    minStock: 300,
    maxStock: 3000,
    price: 3500,
    supplier: "PT. Sanbe Farma",
    batchNo: "AMX-2024-008",
    expiryDate: "2024-03-15",
    status: "expiring",
  },
  {
    id: "INV-006",
    name: "Syringe 3ml",
    category: "Alat Medis",
    unit: "Pcs",
    stock: 3500,
    minStock: 1000,
    maxStock: 5000,
    price: 1500,
    supplier: "PT. B.Braun",
    batchNo: "SYR-2024-015",
    expiryDate: "2026-12-01",
    status: "normal",
  },
];

const recentTransactions = [
  { id: 1, date: "2024-01-12", type: "in", item: "Paracetamol 500mg", qty: 1000, by: "Gudang Pusat" },
  { id: 2, date: "2024-01-12", type: "out", item: "Infus RL 500ml", qty: 50, by: "IGD" },
  { id: 3, date: "2024-01-11", type: "out", item: "Masker N95", qty: 30, by: "Rawat Inap" },
  { id: 4, date: "2024-01-11", type: "in", item: "Sarung Tangan Latex M", qty: 20, by: "PO-2024-005" },
  { id: 5, date: "2024-01-10", type: "out", item: "Syringe 3ml", qty: 200, by: "Poliklinik" },
];

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showAddDialog, setShowAddDialog] = useState(false);

  const filteredItems = inventoryItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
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
      case "normal":
        return "bg-success/10 text-success border-success/20";
      case "low":
        return "bg-warning/10 text-warning border-warning/20";
      case "critical":
        return "bg-critical/10 text-critical border-critical/20";
      case "expiring":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "normal":
        return "Normal";
      case "low":
        return "Stok Rendah";
      case "critical":
        return "Kritis";
      case "expiring":
        return "Segera Kadaluarsa";
      default:
        return status;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Obat":
        return <Pill className="h-5 w-5" />;
      case "Alat Medis":
        return <Syringe className="h-5 w-5" />;
      case "APD":
        return <Stethoscope className="h-5 w-5" />;
      default:
        return <Box className="h-5 w-5" />;
    }
  };

  const lowStockCount = inventoryItems.filter((i) => i.status === "low" || i.status === "critical").length;
  const expiringCount = inventoryItems.filter((i) => i.status === "expiring").length;
  const totalValue = inventoryItems.reduce((sum, i) => sum + i.stock * i.price, 0);

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Package className="h-8 w-8 text-primary" />
              Inventory & Logistik
            </h1>
            <p className="text-muted-foreground mt-1">
              Manajemen stok obat, alat medis, dan bahan habis pakai
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Tambah Item
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Tambah Item Baru</DialogTitle>
                  <DialogDescription>
                    Tambahkan item baru ke inventori
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Nama Item</Label>
                      <Input placeholder="Nama obat/alat" />
                    </div>
                    <div>
                      <Label>Kategori</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih kategori" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="obat">Obat</SelectItem>
                          <SelectItem value="alat-medis">Alat Medis</SelectItem>
                          <SelectItem value="apd">APD</SelectItem>
                          <SelectItem value="cairan">Cairan Infus</SelectItem>
                          <SelectItem value="bhp">Bahan Habis Pakai</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Satuan</Label>
                      <Input placeholder="Tablet, Pcs, Box" />
                    </div>
                    <div>
                      <Label>Stok Minimal</Label>
                      <Input type="number" placeholder="0" />
                    </div>
                    <div>
                      <Label>Stok Maksimal</Label>
                      <Input type="number" placeholder="0" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Harga Satuan</Label>
                      <Input type="number" placeholder="0" />
                    </div>
                    <div>
                      <Label>Supplier</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih supplier" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kimia-farma">PT. Kimia Farma</SelectItem>
                          <SelectItem value="sanbe">PT. Sanbe Farma</SelectItem>
                          <SelectItem value="otsuka">PT. Otsuka</SelectItem>
                          <SelectItem value="bbraun">PT. B.Braun</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>No. Batch</Label>
                      <Input placeholder="XXX-2024-001" />
                    </div>
                    <div>
                      <Label>Tanggal Kadaluarsa</Label>
                      <Input type="date" />
                    </div>
                  </div>
                  <Button className="w-full">
                    <Plus className="mr-2 h-4 w-4" />
                    Simpan Item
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
                  <p className="text-sm text-muted-foreground">Total Item</p>
                  <p className="text-2xl font-bold">{inventoryItems.length}</p>
                </div>
                <Package className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Stok Rendah/Kritis</p>
                  <p className="text-2xl font-bold text-warning">{lowStockCount}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Segera Kadaluarsa</p>
                  <p className="text-2xl font-bold text-critical">{expiringCount}</p>
                </div>
                <Calendar className="h-8 w-8 text-critical" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Nilai Inventori</p>
                  <p className="text-2xl font-bold">{formatCurrency(totalValue)}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="stock" className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <TabsList>
              <TabsTrigger value="stock">Stok Barang</TabsTrigger>
              <TabsTrigger value="transactions">Transaksi</TabsTrigger>
              <TabsTrigger value="orders">Pengadaan</TabsTrigger>
            </TabsList>
            <div className="flex gap-2">
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua</SelectItem>
                  <SelectItem value="Obat">Obat</SelectItem>
                  <SelectItem value="Alat Medis">Alat Medis</SelectItem>
                  <SelectItem value="APD">APD</SelectItem>
                  <SelectItem value="Cairan Infus">Cairan Infus</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Cari item..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
            </div>
          </div>

          <TabsContent value="stock" className="space-y-4">
            <Card>
              <CardContent className="pt-6">
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium">Item</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Kategori</th>
                        <th className="px-4 py-3 text-center text-sm font-medium">Stok</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Batch / Exp</th>
                        <th className="px-4 py-3 text-right text-sm font-medium">Harga</th>
                        <th className="px-4 py-3 text-center text-sm font-medium">Status</th>
                        <th className="px-4 py-3 text-center text-sm font-medium">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {filteredItems.map((item) => (
                        <tr key={item.id} className="hover:bg-muted/50">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                {getCategoryIcon(item.category)}
                              </div>
                              <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-xs text-muted-foreground">{item.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm">{item.category}</td>
                          <td className="px-4 py-3">
                            <div className="text-center">
                              <p className="font-medium">{item.stock} {item.unit}</p>
                              <Progress
                                value={(item.stock / item.maxStock) * 100}
                                className="h-1 mt-1"
                              />
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm">
                            <p>{item.batchNo}</p>
                            <p className="text-xs text-muted-foreground">{item.expiryDate}</p>
                          </td>
                          <td className="px-4 py-3 text-sm text-right">
                            {formatCurrency(item.price)}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <Badge className={getStatusColor(item.status)}>
                              {getStatusLabel(item.status)}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <Button variant="ghost" size="sm">
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Riwayat Transaksi</CardTitle>
                <CardDescription>Catatan keluar masuk barang</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentTransactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-10 w-10 rounded-full flex items-center justify-center ${
                            tx.type === "in"
                              ? "bg-success/10 text-success"
                              : "bg-critical/10 text-critical"
                          }`}
                        >
                          {tx.type === "in" ? (
                            <TrendingUp className="h-5 w-5" />
                          ) : (
                            <TrendingDown className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{tx.item}</p>
                          <p className="text-sm text-muted-foreground">
                            {tx.type === "in" ? "Masuk dari" : "Keluar ke"}: {tx.by}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-bold ${
                            tx.type === "in" ? "text-success" : "text-critical"
                          }`}
                        >
                          {tx.type === "in" ? "+" : "-"}{tx.qty}
                        </p>
                        <p className="text-xs text-muted-foreground">{tx.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Purchase Orders</CardTitle>
                    <CardDescription>Daftar pengadaan barang</CardDescription>
                  </div>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Buat PO Baru
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">PO-2024-006</p>
                        <Badge className="bg-warning/10 text-warning">Pending</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        PT. Kimia Farma • 5 items
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatCurrency(12500000)}</p>
                      <p className="text-xs text-muted-foreground">13 Jan 2024</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">PO-2024-005</p>
                        <Badge className="bg-success/10 text-success">Diterima</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        PT. Otsuka • 3 items
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatCurrency(8750000)}</p>
                      <p className="text-xs text-muted-foreground">10 Jan 2024</p>
                    </div>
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
