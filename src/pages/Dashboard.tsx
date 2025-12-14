import { MainLayout } from "@/components/layout/MainLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { QueueDisplay } from "@/components/dashboard/QueueDisplay";
import { BedAvailability } from "@/components/dashboard/BedAvailability";
import { RecentPatients } from "@/components/dashboard/RecentPatients";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import {
  Users,
  UserPlus,
  Stethoscope,
  BedDouble,
  Siren,
  Calendar,
} from "lucide-react";

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
              Dashboard SIMRS
            </h1>
            <p className="text-muted-foreground">
              Selamat datang kembali, Dr. Admin
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-card px-4 py-2 shadow-sm">
            <Calendar className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-foreground">
              {new Date().toLocaleDateString("id-ID", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Pasien Hari Ini"
            value={156}
            change="+12% dari kemarin"
            changeType="positive"
            icon={Users}
            iconColor="bg-primary/10 text-primary"
          />
          <StatCard
            title="Pendaftaran Baru"
            value={23}
            change="+5 dalam 1 jam"
            changeType="positive"
            icon={UserPlus}
            iconColor="bg-success/10 text-success"
          />
          <StatCard
            title="Rawat Inap Aktif"
            value={89}
            change="82% okupansi"
            changeType="neutral"
            icon={BedDouble}
            iconColor="bg-warning/10 text-warning"
          />
          <StatCard
            title="Kasus IGD"
            value={7}
            change="2 kritis"
            changeType="negative"
            icon={Siren}
            iconColor="bg-critical/10 text-critical"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-2">
            <ActivityChart />
            <RecentPatients />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <QueueDisplay />
            <BedAvailability />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
