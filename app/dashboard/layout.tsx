import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import AdminShell from "@/app/components/AdminShell";
import { authOptions } from "@/app/lib/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (!session) {
    redirect("/login");
  }

  if (role !== "ADMIN") {
    redirect("/");
  }

  return <AdminShell>{children}</AdminShell>;
}
