import { headers } from "next/headers";
import { draftIsPublished, listImages, readDraft } from "@/lib/content";
import { AdminPanel } from "@/app/admin/panel";
import { getIdentity } from "../../../cursor/identity";

export default async function AdminPage() {
  const identity = await getIdentity(await headers());
  if (!identity.verified || identity.kind !== "person") {
    return <p className="adm-hint">Šis priekšskatījums ir tikai apskatei. Rediģēšana šeit nav ieslēgta.</p>;
  }
  const draft = readDraft();
  return <AdminPanel initial={draft} published={draftIsPublished(draft)} images={listImages()} />;
}
