import Card, { CardBody, CardHeader } from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <SectionHeader title="Dashboard" subtitle="Overview of key hospital metrics" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader title="Total Patients" />
          <CardBody>
            <div className="text-3xl font-semibold">128</div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Active Doctors" />
          <CardBody>
            <div className="text-3xl font-semibold">24</div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Today Appointments" />
          <CardBody>
            <div className="text-3xl font-semibold">37</div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Pending Bills" />
          <CardBody>
            <div className="text-3xl font-semibold">12</div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}


