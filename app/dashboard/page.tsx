import Statistics from "@/components/mainpage/statistics";
import UserGrid from "@/components/mainpage/UserGrid";

export default function Dashboard() {
  return (
    <div className="space-y-4">
      {/* Section: Statistics */}
      <section>
        <Statistics />
      </section>

      <section>
        <UserGrid />
      </section>
    </div>
  );
}