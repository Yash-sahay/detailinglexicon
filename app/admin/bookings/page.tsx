import BookingWizard from "../components/BookingWizard";
import DashboardLayout from "../components/DashboardLayout";


export default function BookingsPage() {
  return (
    <DashboardLayout
      title="Bookings"
      subtitle="Manage all scheduled detailing jobs."
    >
      <BookingWizard />
    </DashboardLayout>
  );
}