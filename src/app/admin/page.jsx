import { getAuthenticatedEmail } from "@/lib/auth";
import { getBanner, getPosts } from "@/lib/cmsStore";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Studio CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const adminEmail = await getAuthenticatedEmail();
  const authed = Boolean(adminEmail);
  const [initialBanner, initialPosts] = authed
    ? await Promise.all([getBanner(), getPosts()])
    : [null, []];
  return (
    <AdminDashboardClient
      initialAuthenticated={authed}
      initialEmail={adminEmail || ""}
      initialBanner={initialBanner}
      initialPosts={initialPosts}
    />
  );
}
