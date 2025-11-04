import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import AdminDashboardClient from "./AdminDashboardClient";

async function AdminPage() {
  const user = await currentUser();

  if (!user) redirect("/");

  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const userEmail = user.emailAddresses[0]?.emailAddress?.toLowerCase().trim();

  console.log("✅ Logged-in user:", userEmail);
  console.log("👑 Admin email:", adminEmail);

  if (!adminEmail || userEmail !== adminEmail) {
    console.log("🚫 Not admin, redirecting to /dashboard");
    redirect("/dashboard");
  }

  console.log("🎉 Admin verified — showing admin dashboard!");
  return <AdminDashboardClient />;
}

export default AdminPage;
