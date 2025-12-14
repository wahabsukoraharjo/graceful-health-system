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
  CreditCard,
  Search,
  Receipt,
  Wallet,
  FileText,
  Printer,
  CheckCircle,
  Clock,
  AlertCircle,
  User,
  Calendar,
  Building2,
  Banknote,
  QrCode,
} from "lucide-react";

// Mock billing data
const billingRecords = [
  {
    id: "INV-2024-001",
    patientName: "Ahmad Suryadi",
    patientId: "RI-001",
    type: "Rawat Inap",
    date: "2024-01-12",
    items: [
      { name: "Kamar VIP (4 hari)", qty: 4, price: 500000, total: 2000000 },
      { name: "Visite Dokter Sp.PD", qty: 4, price: 150000, total: 600000 },
      { name: "Infus RL 500ml", qty: 8, price: 25000, total: 200000 },
      { name: "Paracetamol 500mg", qty: 12, price: 2500, total: 30000 },
      { name: "Pemeriksaan Lab DL", qty: 3, price: 85000, total: 255000 },
    ],
    subtotal: 3085000,
    insurance: 2500000,
    patientShare: 585000,
    status: "pending",
    paymentMethod: null,
  },
  {
    id: "INV-2024-002",
    patientName: "Rina Wulandari",
    patientId: "RI-004",
    type: "Rawat Inap",
    date: "2024-01-11",
    items: [
      { name: "Kamar Kelas 2 (3 hari)", qty: 3, price: 250000, total: 750000 },
      { name: "Sectio Caesaria", qty: 1, price: 8000000, total: 8000000 },
      { name: "Visite Dokter Sp.OG", qty: 3, price: 200000, total: 600000 },
      { name: "Obat-obatan", qty: 1, price: 350000, total: 350000 },
    ],
    subtotal: 9700000,
    insurance: 7500000,
    patientShare: 2200000,
    status: "paid",
    paymentMethod: "Transfer Bank",
  },
  {
    id: "INV-2024-003",
    patientName: "Budi Prakoso",
    patientId: "RJ-015",
    type: "Rawat Jalan",
    date: "2024-01-12",
    items: [
      { name: "Konsultasi Sp.PD", qty: 1, price: 150000, total: 150000 },
      { name: "Resep Obat", qty: 1, price: 125000, total: 125000 },
    ],
    subtotal: 275000,
    insurance: 0,
    patientShare: 275000,
    status: "pending",
    paymentMethod: null,
  },
];

const todayTransactions = [
  { id: 1, time: "08:15", patient: "Dewi Sartika", amount: 175000, method: "Tunai" },
  { id: 2, time: "09:30", patient: "Agus Santoso", amount: 450000, method: "QRIS" },
  { id: 3, time: "10:45", patient: "Linda Kusuma", amount: 325000, method: "Kartu Debit" },
  { id: 4, time: "11:20", patient: "Rina Wulandari", amount: 2200000, method: "Transfer Bank" },
  { id: 5, time: "13:00", patient: "Hendra Wijaya", amount: 185000, method: "Tunai" },
];

export default function Billing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedInvoice, setSelectedInvoice] = useState<typeof billingRecords[0] | null>(null);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);

  const filteredRecords = billingRecords.filter(
    (record) =>
      record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-success/10 text-success border-success/20";
      case "pending":
        return "bg-warning/10 text-warning border-warning/20";
      case "overdue":
        return "bg-critical/10 text-critical border-critical/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "paid":
        return "Lunas";
      case "pending":
        return "Belum Bayar";
      case "overdue":
        return "Jatuh Tempo";
      default:
        return status;
    }
  };

  const totalPending = billingRecords.filter((r) => r.status === "pending").reduce((sum, r) => sum + r.patientShare, 0);
  const totalPaid = billingRecords.filter((r) => r.status === "paid").reduce((sum, r) => sum + r.patientShare, 0);
  const todayTotal = todayTransactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <CreditCard className="h-8 w-8 text-primary" />
              Billing & Kasir
            </h1>
            <p className="text-muted-foreground mt-1">
              Manajemen tagihan dan pembayaran pasien
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Laporan Harian
            </Button>
            <Button>
              <Receipt className="mr-2 h-4 w-4" />
              Buat Invoice
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pendapatan Hari Ini</p>
                  <p className="text-2xl font-bold text-success">{formatCurrency(todayTotal)}</p>
                </div>
                <Wallet className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Piutang Pending</p>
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
                  <p className="text-sm text-muted-foreground">Sudah Dibayar</p>
                  <p className="text-2xl font-bold">{formatCurrency(totalPaid)}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Transaksi Hari Ini</p>
                  <p className="text-2xl font-bold">{todayTransactions.length}</p>
                </div>
                <Receipt className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Invoice List */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle>Daftar Tagihan</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Cari invoice..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {filteredRecords.map((record) => (
                <div
                  key={record.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedInvoice?.id === record.id
                      ? "border-primary bg-primary/5"
                      : "hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedInvoice(record)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{record.patientName}</p>
                        <Badge variant="outline">{record.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {record.id} • {record.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatCurrency(record.patientShare)}</p>
                      <Badge className={getStatusColor(record.status)}>
                        {getStatusLabel(record.status)}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Invoice Detail / Payment */}
          <Card>
            <CardHeader>
              <CardTitle>Detail Tagihan</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedInvoice ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{selectedInvoice.patientName}</p>
                      <p className="text-sm text-muted-foreground">{selectedInvoice.patientId}</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Rincian Biaya:</p>
                    {selectedInvoice.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.name} x{item.qty}
                        </span>
                        <span>{formatCurrency(item.total)}</span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>{formatCurrency(selectedInvoice.subtotal)}</span>
                    </div>
                    {selectedInvoice.insurance > 0 && (
                      <div className="flex justify-between text-sm text-success">
                        <span>Ditanggung Asuransi</span>
                        <span>-{formatCurrency(selectedInvoice.insurance)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total Bayar</span>
                      <span className="text-primary">{formatCurrency(selectedInvoice.patientShare)}</span>
                    </div>
                  </div>

                  {selectedInvoice.status === "pending" && (
                    <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
                      <DialogTrigger asChild>
                        <Button className="w-full">
                          <Wallet className="mr-2 h-4 w-4" />
                          Proses Pembayaran
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Pembayaran</DialogTitle>
                          <DialogDescription>
                            Total: {formatCurrency(selectedInvoice.patientShare)}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Metode Pembayaran</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih metode" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="tunai">
                                  <div className="flex items-center gap-2">
                                    <Banknote className="h-4 w-4" />
                                    Tunai
                                  </div>
                                </SelectItem>
                                <SelectItem value="qris">
                                  <div className="flex items-center gap-2">
                                    <QrCode className="h-4 w-4" />
                                    QRIS
                                  </div>
                                </SelectItem>
                                <SelectItem value="debit">
                                  <div className="flex items-center gap-2">
                                    <CreditCard className="h-4 w-4" />
                                    Kartu Debit
                                  </div>
                                </SelectItem>
                                <SelectItem value="credit">
                                  <div className="flex items-center gap-2">
                                    <CreditCard className="h-4 w-4" />
                                    Kartu Kredit
                                  </div>
                                </SelectItem>
                                <SelectItem value="transfer">
                                  <div className="flex items-center gap-2">
                                    <Building2 className="h-4 w-4" />
                                    Transfer Bank
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Jumlah Diterima</Label>
                            <Input type="number" placeholder="0" />
                          </div>
                          <Button className="w-full">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Konfirmasi Pembayaran
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}

                  {selectedInvoice.status === "paid" && (
                    <div className="space-y-2">
                      <div className="p-3 bg-success/10 rounded-lg text-center">
                        <CheckCircle className="h-8 w-8 mx-auto text-success mb-2" />
                        <p className="font-medium text-success">Pembayaran Lunas</p>
                        <p className="text-sm text-muted-foreground">
                          Via {selectedInvoice.paymentMethod}
                        </p>
                      </div>
                      <Button variant="outline" className="w-full">
                        <Printer className="mr-2 h-4 w-4" />
                        Cetak Kwitansi
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <Receipt className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Pilih tagihan untuk melihat detail</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Today's Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Transaksi Hari Ini</CardTitle>
            <CardDescription>Riwayat pembayaran yang diterima hari ini</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">Waktu</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Pasien</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Metode</th>
                    <th className="px-4 py-3 text-right text-sm font-medium">Jumlah</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {todayTransactions.map((tx) => (
                    <tr key={tx.id}>
                      <td className="px-4 py-3 text-sm">{tx.time}</td>
                      <td className="px-4 py-3 text-sm font-medium">{tx.patient}</td>
                      <td className="px-4 py-3 text-sm">
                        <Badge variant="outline">{tx.method}</Badge>
                      </td>
                      <td className="px-4 py-3 text-sm text-right font-medium text-success">
                        {formatCurrency(tx.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-muted">
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-sm font-medium">
                      Total Hari Ini
                    </td>
                    <td className="px-4 py-3 text-sm text-right font-bold text-success">
                      {formatCurrency(todayTotal)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
