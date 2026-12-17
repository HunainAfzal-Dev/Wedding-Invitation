import { WeddingInvitationApp } from "@/components/guest/WeddingInvitationApp";
import { loadWeddingStore, sanitizePublicConfig } from "@/lib/server-store";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const store = await loadWeddingStore();
  return (
    <WeddingInvitationApp
      initialConfig={sanitizePublicConfig(store.config)}
      initialSource={store.source}
    />
  );
}
