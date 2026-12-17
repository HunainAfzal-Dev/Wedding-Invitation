import { AdminPortal } from "@/components/admin/AdminPortal";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { readWeddingConfig } from "@/lib/server-store";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const config = await readWeddingConfig();

  return (
    <AdminPortal
      initialAuthenticated={authenticated}
      monogram={config.couple.monogram}
      initialData={authenticated ? config : null}
    />
  );
}
