import { draftIsPublished, listImages, readDraft } from "@/lib/content";
import { AdminPanel } from "@/app/admin/panel";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const draft = readDraft();
  return <AdminPanel initial={draft} published={draftIsPublished(draft)} images={listImages()} />;
}
