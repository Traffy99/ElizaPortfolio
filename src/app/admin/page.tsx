import { cookies } from "next/headers";
import { draftIsPublished, listImages, readDraft } from "@/lib/content";
import { AdminPanel } from "@/app/admin/panel";
import { AdminLogin } from "@/app/admin/login";
import { SESSION_COOKIE, adminConfigured, sessionValid } from "@/lib/editor-auth";

export default async function AdminPage() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!sessionValid(token)) return <AdminLogin configured={adminConfigured()} />;
  const draft = readDraft();
  return <AdminPanel initial={draft} published={draftIsPublished(draft)} images={listImages()} />;
}
