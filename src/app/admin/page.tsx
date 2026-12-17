import { AdminPortal } from "@/components/admin/AdminPortal";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { loadWeddingStore } from "@/lib/server-store";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const store = await loadWeddingStore();

  return (
    <AdminPortal
      initialAuthenticated={authenticated}
      monogram={store.config.couple.monogram}
      initialData={authenticated ? store.config : null}
      initialBackend={store.backend}
    />
  );
}
