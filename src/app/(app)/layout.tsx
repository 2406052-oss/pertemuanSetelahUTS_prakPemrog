import { AuthGuard } from "@/lib/auth";
import { AppDataProvider } from "@/lib/store";
import { AppShell } from "@/components/layout/app-shell";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <AuthGuard>
      <AppDataProvider>
        <AppShell>{children}</AppShell>
      </AppDataProvider>
    </AuthGuard>
  );
}
