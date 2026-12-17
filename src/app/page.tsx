import { WeddingInvitationApp } from "@/components/guest/WeddingInvitationApp";
import { readWeddingConfig, sanitizePublicConfig } from "@/lib/server-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const config = await readWeddingConfig();
  return <WeddingInvitationApp initialConfig={sanitizePublicConfig(config)} />;
}
