type Bill = {
  id: string;
  patient: string;
  amount: number;
  status: "Paid" | "Pending";
};

const mockBills: Bill[] = [
  { id: "B-4001", patient: "John Doe", amount: 2500, status: "Paid" },
  { id: "B-4002", patient: "Jane Smith", amount: 1200, status: "Pending" },
  { id: "B-4003", patient: "Aarav Patel", amount: 800, status: "Pending" },
];

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Billing</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="text-left text-sm text-black/60 dark:text-white/60">
              <th className="border-b border-black/10 dark:border-white/10 p-2">ID</th>
              <th className="border-b border-black/10 dark:border-white/10 p-2">Patient</th>
              <th className="border-b border-black/10 dark:border-white/10 p-2">Amount (₹)</th>
              <th className="border-b border-black/10 dark:border-white/10 p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockBills.map((b) => (
              <tr key={b.id} className="text-sm">
                <td className="border-b border-black/10 dark:border-white/10 p-2">{b.id}</td>
                <td className="border-b border-black/10 dark:border-white/10 p-2">{b.patient}</td>
                <td className="border-b border-black/10 dark:border-white/10 p-2">{b.amount.toLocaleString()}</td>
                <td className="border-b border-black/10 dark:border-white/10 p-2">{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


