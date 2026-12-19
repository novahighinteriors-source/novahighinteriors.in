"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Inbox,
  Lock,
  LogOut,
  Menu,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { DEFAULT_HERO_IMAGE, resolveSafeImage } from "@/data/studioData";

const EMPTY_POST_FORM = {
  title: "",
  slug: "",
  category: "Architecture",
  date: "December 2026",
  readTime: "4 min read",
  metaTitle: "",
  metaDescription: "",
  excerpt: "",
  image: "",
  content: "",
};

function toSlug(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function AdminDashboardClient({
  initialAuthenticated,
  initialEmail,
  initialBanner,
  initialPosts,
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [signedInEmail, setSignedInEmail] = useState(initialEmail || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState("banner");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Banner state
  const [banner, setBanner] = useState(() =>
    initialBanner
      ? {
          ...initialBanner,
          image: resolveSafeImage(initialBanner.image, DEFAULT_HERO_IMAGE),
        }
      : {
          eyebrow: "",
          headlineLine1: "",
          headlineItalic: "",
          supportingText: "",
          ctaPrimaryText: "",
          ctaSecondaryText: "",
          image: DEFAULT_HERO_IMAGE,
        }
  );
  const [bannerSaving, setBannerSaving] = useState(false);

  // Blog posts state
  const [posts, setPosts] = useState(initialPosts || []);
  const [enquiries, setEnquiries] = useState([]);
  const [cmsLoading, setCmsLoading] = useState(Boolean(initialAuthenticated));
  const [editingSlug, setEditingSlug] = useState(null); // null = new post mode
  const [postForm, setPostForm] = useState(EMPTY_POST_FORM);
  const [postSaving, setPostSaving] = useState(false);
  const [uploadingTarget, setUploadingTarget] = useState(null);

  const flashStatus = (msg) => {
    setErrorMessage("");
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(""), 4000);
  };

  const flashError = (msg) => {
    setStatusMessage("");
    setErrorMessage(msg);
  };

  const fetchAllCms = useCallback(async () => {
    const [bannerRes, postsRes, enquiriesRes] = await Promise.all([
      fetch("/api/banner", { cache: "no-store" }),
      fetch("/api/posts", { cache: "no-store" }),
      fetch("/api/enquiries", { cache: "no-store" }),
    ]);
    const bannerData = bannerRes.ok ? (await bannerRes.json()).banner : null;
    const postsData = postsRes.ok ? (await postsRes.json()).posts || [] : null;
    const enquiriesData = enquiriesRes.ok
      ? (await enquiriesRes.json()).enquiries || []
      : null;
    return { bannerData, postsData, enquiriesData };
  }, []);

  const loadCmsData = useCallback(async () => {
    setCmsLoading(true);
    try {
      const { bannerData, postsData, enquiriesData } = await fetchAllCms();
      if (bannerData) setBanner(bannerData);
      if (postsData) setPosts(postsData);
      if (enquiriesData) setEnquiries(enquiriesData);
    } catch {
      flashError("Failed to load studio CMS data.");
    } finally {
      setCmsLoading(false);
    }
  }, [fetchAllCms]);

  useEffect(() => {
    if (!initialAuthenticated) return;
    let cancelled = false;
    fetchAllCms()
      .then(({ bannerData, postsData, enquiriesData }) => {
        if (cancelled) return;
        if (bannerData) setBanner(bannerData);
        if (postsData) setPosts(postsData);
        if (enquiriesData) setEnquiries(enquiriesData);
      })
      .catch(() => {
        if (!cancelled) setErrorMessage("Failed to load studio CMS data.");
      })
      .finally(() => {
        if (!cancelled) setCmsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [initialAuthenticated, fetchAllCms]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAuthError(json.error || "Authentication failed.");
      } else {
        setAuthenticated(true);
        setSignedInEmail(json.email || email);
        setPassword("");
        await loadCmsData();
      }
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthenticated(false);
    setSignedInEmail("");
  };

  const handleImageUpload = async (file, target) => {
    if (!file) return;
    setUploadingTarget(target);
    setErrorMessage("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        flashError(json.error || "Image upload failed.");
        return;
      }
      if (target === "banner") {
        setBanner((prev) => ({ ...prev, image: json.url }));
      } else {
        setPostForm((prev) => ({ ...prev, image: json.url }));
      }
      flashStatus("Image uploaded and selected.");
    } catch {
      flashError("Image upload failed.");
    } finally {
      setUploadingTarget(null);
    }
  };

  const handleSaveBanner = async (e) => {
    e.preventDefault();
    setBannerSaving(true);
    setErrorMessage("");
    try {
      const res = await fetch("/api/banner", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(banner),
      });
      const json = await res.json();
      if (!res.ok) {
        flashError(json.error || "Failed to save banner.");
      } else {
        setBanner(json.banner);
        flashStatus("Hero banner updated live on the homepage.");
      }
    } catch {
      flashError("Network error saving banner.");
    } finally {
      setBannerSaving(false);
    }
  };

  const handleSelectPostForEdit = (post) => {
    setEditingSlug(post.slug);
    setPostForm({
      title: post.title || "",
      slug: post.slug || "",
      category: post.category || "Architecture",
      date: post.date || "",
      readTime: post.readTime || "4 min read",
      metaTitle: post.metaTitle || post.title || "",
      metaDescription: post.metaDescription || post.excerpt || "",
      excerpt: post.excerpt || "",
      image: resolveSafeImage(post.image, ""),
      content: post.content || (post.body || []).join("\n\n"),
    });
    setErrorMessage("");
  };

  const handleNewPostMode = () => {
    setEditingSlug(null);
    setPostForm(EMPTY_POST_FORM);
    setErrorMessage("");
  };

  const handleSavePost = async (e) => {
    e.preventDefault();
    setPostSaving(true);
    setErrorMessage("");

    try {
      const endpoint = editingSlug
        ? `/api/posts/${editingSlug}`
        : "/api/posts";
      const method = editingSlug ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postForm),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        flashError(json.error || "Could not save blog post.");
        return;
      }

      await loadCmsData();
      setEditingSlug(json.post.slug);
      setPostForm({
        ...json.post,
        content: json.post.content || (json.post.body || []).join("\n\n"),
      });
      flashStatus(
        editingSlug
          ? "Blog post & SEO metadata updated."
          : "New blog post published with SEO metadata."
      );
    } catch {
      flashError("Network error saving blog post.");
    } finally {
      setPostSaving(false);
    }
  };

  const handleDeletePost = async (slug) => {
    if (!window.confirm("Delete this blog post permanently?")) return;
    try {
      const res = await fetch(`/api/posts/${slug}`, { method: "DELETE" });
      if (!res.ok) {
        const json = await res.json();
        flashError(json.error || "Failed to delete post.");
        return;
      }
      await loadCmsData();
      if (editingSlug === slug) {
        handleNewPostMode();
      }
      flashStatus("Blog post deleted.");
    } catch {
      flashError("Network error deleting post.");
    }
  };

  if (!authenticated) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#F7F6F3] px-6 py-16">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-[#25231F] hover:text-[#A18A6B]">
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Back to Website</span>
            </Link>
            <Image
              src="/images/Header-logo.svg"
              alt="Nova High Interiors"
              width={344}
              height={394}
              unoptimized
              className="h-10 w-auto object-contain"
            />
          </div>

          <div className="border border-[#25231F]/15 bg-white p-8 sm:p-10">
            <div className="flex items-center gap-3 text-[#A18A6B]">
              <Lock className="h-4 w-4" strokeWidth={1.5} />
              <span className="font-sans text-[10px] uppercase tracking-[0.26em]">
                Nova High Interiors CMS
              </span>
            </div>
            <h1 className="mt-4 font-serif text-3xl font-light text-[#25231F]">
              Studio Content Portal
            </h1>
            <p className="mt-2 font-sans text-sm font-light leading-relaxed text-[#000000]">
              Sign in with your studio admin email and password to manage the
              homepage hero banner, blog posts, and enquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]"
                >
                  Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="novahighinteriors@gmail.com"
                  required
                  className="mt-2 w-full border-b border-[#25231F]/30 bg-transparent py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="mt-2 w-full border-b border-[#25231F]/30 bg-transparent py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                />
              </div>

              {authError && (
                <p className="font-sans text-xs text-[#9E4735]">{authError}</p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-[#24231F] px-6 py-4 font-sans text-xs uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#A18A6B] disabled:opacity-50"
              >
                {authLoading ? "Signing In..." : "Sign In to Studio CMS"}
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  const navItems = [
    { id: "banner", label: "Hero Banner", icon: ImageIcon },
    { id: "blog", label: `Blog Posts (${posts.length})`, icon: FileText },
    {
      id: "enquiries",
      label: `Enquiries (${enquiries.length})`,
      icon: Inbox,
      onOpen: loadCmsData,
    },
  ];

  const activeTitleMap = {
    banner: { eyebrow: "Homepage Hero", title: "Banner Manager" },
    blog: { eyebrow: "Editorial & SEO", title: "Blog Posts Manager" },
    enquiries: { eyebrow: "Client Leads", title: "Project Enquiries" },
  };

  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-white text-[#25231F]">
      {/* Dedicated Left Sidebar (No Public Header/Footer) */}
      <aside className="w-full lg:w-72 shrink-0 bg-[#24231F] text-white flex flex-col justify-between">
        <div>
          {/* Sidebar Brand Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <Link href="/" className="flex items-center gap-3 focus:outline-none">
              <Image
                src="/images/Header-logo.svg"
                alt="Nova High Interiors"
                width={344}
                height={394}
                unoptimized
                className="h-10 w-auto object-contain"
              />
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#A18A6B]">
                  Studio CMS
                </p>
                <p className="font-serif text-lg font-light text-white">
                  Noida Admin
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle admin navigation"
              className="inline-flex lg:hidden items-center justify-center p-2 text-white/80 hover:text-white"
            >
              {sidebarOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>

          {/* Sidebar Nav Links */}
          <nav
            aria-label="Admin Sidebar Navigation"
            className={`${
              sidebarOpen ? "block" : "hidden"
            } lg:block px-4 py-6 space-y-2`}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                    if (item.onOpen) item.onOpen();
                  }}
                  className={`flex w-full items-center gap-3 px-4 py-3.5 text-left font-sans text-xs uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? "bg-[#A18A6B] text-[#24231F] font-medium"
                      : "text-[#EAE5DC]/80 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom Actions */}
        <div
          className={`${
            sidebarOpen ? "block" : "hidden"
          } lg:block border-t border-white/10 px-6 py-6 space-y-4`}
        >
          {signedInEmail && (
            <div className="space-y-1">
              <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A18A6B]">
                Signed In As
              </p>
              <p className="truncate font-sans text-xs text-[#EAE5DC]/85">
                {signedInEmail}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-1">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center justify-between border border-white/20 px-4 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#EAE5DC] transition-colors hover:border-white hover:text-white"
            >
              <span>View Live Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-between border border-white/20 px-4 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#EAE5DC] transition-colors hover:bg-white hover:text-[#24231F]"
            >
              <span>Sign Out</span>
              <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 bg-white px-5 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
        {/* Section Heading */}
        <div className="border-b border-[#25231F]/12 pb-6">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#A18A6B]">
            {activeTitleMap[activeTab].eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-light text-[#25231F]">
            {activeTitleMap[activeTab].title}
          </h1>
        </div>

        {/* Feedback Banners */}
        {statusMessage && (
          <div className="mt-6 flex items-center gap-3 border border-[#A18A6B] bg-[#F7F6F3] px-5 py-3.5 text-sm text-[#25231F]">
            <CheckCircle2 className="h-4 w-4 text-[#A18A6B]" strokeWidth={1.75} />
            <span>{statusMessage}</span>
          </div>
        )}
        {errorMessage && (
          <div className="mt-6 border border-[#9E4735] bg-[#9E4735]/8 px-5 py-3.5 text-sm text-[#9E4735]">
            {errorMessage}
          </div>
        )}

        {/* TAB 1: HERO BANNER MANAGER */}
        {activeTab === "banner" && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form */}
            <form
              onSubmit={handleSaveBanner}
              className="lg:col-span-7 min-w-0 space-y-6 border border-[#25231F]/12 bg-[#F7F6F3] p-6 sm:p-8"
            >
              <h2 className="font-serif text-3xl font-light text-[#25231F]">
                Edit Hero Banner
              </h2>

              <div>
                <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                  Eyebrow Label
                </label>
                <input
                  type="text"
                  value={banner.eyebrow}
                  onChange={(e) =>
                    setBanner((prev) => ({ ...prev, eyebrow: e.target.value }))
                  }
                  className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                    Headline Line 1 *
                  </label>
                  <input
                    type="text"
                    required
                    value={banner.headlineLine1}
                    onChange={(e) =>
                      setBanner((prev) => ({
                        ...prev,
                        headlineLine1: e.target.value,
                      }))
                    }
                    className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                    Headline Line 2 (Italic)
                  </label>
                  <input
                    type="text"
                    value={banner.headlineItalic}
                    onChange={(e) =>
                      setBanner((prev) => ({
                        ...prev,
                        headlineItalic: e.target.value,
                      }))
                    }
                    className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                  Supporting Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={banner.supportingText}
                  onChange={(e) =>
                    setBanner((prev) => ({
                      ...prev,
                      supportingText: e.target.value,
                    }))
                  }
                  className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                    Primary CTA Label
                  </label>
                  <input
                    type="text"
                    value={banner.ctaPrimaryText}
                    onChange={(e) =>
                      setBanner((prev) => ({
                        ...prev,
                        ctaPrimaryText: e.target.value,
                      }))
                    }
                    className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                    Secondary CTA Label
                  </label>
                  <input
                    type="text"
                    value={banner.ctaSecondaryText}
                    onChange={(e) =>
                      setBanner((prev) => ({
                        ...prev,
                        ctaSecondaryText: e.target.value,
                      }))
                    }
                    className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Banner Image Upload (Cloudinary) */}
              <div className="space-y-3 pt-2">
                <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                  Banner Background Image (Cloudinary)
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  <label className="inline-flex cursor-pointer items-center gap-2 border border-[#25231F] bg-white px-4 py-2.5 font-sans text-xs uppercase tracking-[0.18em] text-[#25231F] hover:bg-[#24231F] hover:text-white">
                    <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>
                      {uploadingTarget === "banner"
                        ? "Uploading to Cloudinary..."
                        : "Upload Banner Image"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], "banner")
                      }
                    />
                  </label>
                  {banner.image && (
                    <span className="max-w-xs truncate font-sans text-xs text-[#000000]">
                      {banner.image.includes("res.cloudinary.com")
                        ? "Cloudinary image ready"
                        : banner.image}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={bannerSaving}
                className="inline-flex items-center gap-2 bg-[#24231F] px-8 py-4 font-sans text-xs uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#A18A6B] disabled:opacity-50"
              >
                <Save className="h-4 w-4" strokeWidth={1.5} />
                <span>{bannerSaving ? "Saving..." : "Publish Banner Changes"}</span>
              </button>
            </form>

            {/* Live Banner Preview */}
            <div className="lg:col-span-5 min-w-0">
              <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#A18A6B]">
                Live Hero Preview
              </p>
              <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden bg-[#24231F]">
                {uploadingTarget === "banner" && (
                  <div
                    aria-hidden="true"
                    className="nh-skeleton absolute inset-0 z-20"
                  />
                )}
                <Image
                  src={resolveSafeImage(banner.image, DEFAULT_HERO_IMAGE)}
                  alt="Hero Banner Preview"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24231F]/85 via-[#24231F]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="font-sans text-[9px] uppercase tracking-[0.26em] text-[#EAE5DC]/85">
                    {banner.eyebrow}
                  </p>
                  <p className="mt-2 font-serif text-3xl font-light leading-tight">
                    {banner.headlineLine1}{" "}
                    <span className="italic block text-[#EAE5DC]">
                      {banner.headlineItalic}
                    </span>
                  </p>
                  <p className="mt-2 line-clamp-2 font-sans text-xs font-light text-[#EAE5DC]/85">
                    {banner.supportingText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BLOG POSTS & SEO MANAGER */}
        {activeTab === "blog" && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Existing Posts Sidebar */}
            <div className="lg:col-span-4 min-w-0 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-light text-[#25231F]">
                  Published Articles
                </h2>
                <button
                  type="button"
                  onClick={handleNewPostMode}
                  className="inline-flex items-center gap-1.5 bg-[#24231F] px-3.5 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-white hover:bg-[#A18A6B]"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>New Post</span>
                </button>
              </div>

              <div className="divide-y divide-[#25231F]/12 overflow-hidden border border-[#25231F]/12 bg-[#F7F6F3]">
                {posts.length === 0 ? (
                  <div className="p-6 text-xs leading-relaxed text-[#000000]">
                    No articles published yet. Use the editor to compose and
                    publish your first blog post.
                  </div>
                ) : (
                  posts.map((post) => {
                    const isSelected = editingSlug === post.slug;
                    return (
                      <div
                        key={post.slug}
                        className={`min-w-0 p-5 transition-colors ${
                          isSelected ? "bg-white" : ""
                        }`}
                      >
                        <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#A18A6B]">
                          {post.category} · {post.date}
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-light text-[#25231F]">
                          {post.title}
                        </h3>
                        <p className="mt-1 truncate font-sans text-xs text-[#000000]">
                          Meta Title: {post.metaTitle || post.title}
                        </p>
                        <div className="mt-4 flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => handleSelectPostForEdit(post)}
                            className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#25231F] underline underline-offset-4 hover:text-[#A18A6B]"
                          >
                            Edit
                          </button>
                          <Link
                            href={`/journal/${post.slug}`}
                            target="_blank"
                            className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#000000] hover:text-[#A18A6B]"
                          >
                            View
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeletePost(post.slug)}
                            className="ml-auto inline-flex items-center gap-1 font-sans text-[11px] uppercase tracking-[0.18em] text-[#9E4735] hover:opacity-75"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Post Editor */}
            <form
              onSubmit={handleSavePost}
              className="lg:col-span-8 min-w-0 space-y-6 border border-[#25231F]/12 bg-[#F7F6F3] p-6 sm:p-8"
            >
              <div className="border-b border-[#25231F]/10 pb-4">
                <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#A18A6B]">
                  {editingSlug ? `Editing: /journal/${editingSlug}` : "Create New Blog Post"}
                </p>
                <h2 className="mt-1 font-serif text-3xl font-light text-[#25231F]">
                  {editingSlug ? "Edit Article & SEO" : "Compose New Article"}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                    Post Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={postForm.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPostForm((prev) => ({
                        ...prev,
                        title: val,
                        slug: editingSlug ? prev.slug : toSlug(val),
                        metaTitle: prev.metaTitle || `${val} | Nova High Interiors Noida`,
                      }));
                    }}
                    placeholder="e.g. Top Interior Trends for Sector 150 Noida Villas"
                    className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={postForm.slug}
                    onChange={(e) =>
                      setPostForm((prev) => ({
                        ...prev,
                        slug: toSlug(e.target.value),
                      }))
                    }
                    placeholder="top-interior-trends-noida-villas"
                    className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>
              </div>

              {/* SEO META TITLE & DESCRIPTION */}
              <div className="border border-[#A18A6B]/35 bg-white p-6 space-y-5">
                <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#A18A6B]">
                  Search Engine Optimization (SEO)
                </p>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                      Meta Title *
                    </label>
                    <span className="font-sans text-[10px] text-[#000000]">
                      {postForm.metaTitle.length} / 60 recommended
                    </span>
                  </div>
                  <input
                    type="text"
                    required
                    value={postForm.metaTitle}
                    onChange={(e) =>
                      setPostForm((prev) => ({
                        ...prev,
                        metaTitle: e.target.value,
                      }))
                    }
                    placeholder="SEO title shown in Google search results"
                    className="mt-2 w-full border border-[#25231F]/20 bg-[#F7F6F3] px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                      Meta Description *
                    </label>
                    <span className="font-sans text-[10px] text-[#000000]">
                      {postForm.metaDescription.length} / 160 recommended
                    </span>
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={postForm.metaDescription}
                    onChange={(e) =>
                      setPostForm((prev) => ({
                        ...prev,
                        metaDescription: e.target.value,
                      }))
                    }
                    placeholder="Concise summary for search snippets (Noida keywords, architectural value)..."
                    className="mt-2 w-full border border-[#25231F]/20 bg-[#F7F6F3] px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                    Category
                  </label>
                  <input
                    type="text"
                    value={postForm.category}
                    onChange={(e) =>
                      setPostForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                    Date Label
                  </label>
                  <input
                    type="text"
                    value={postForm.date}
                    onChange={(e) =>
                      setPostForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={postForm.readTime}
                    onChange={(e) =>
                      setPostForm((prev) => ({ ...prev, readTime: e.target.value }))
                    }
                    className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Cover Image Upload (Cloudinary) */}
              <div className="space-y-3">
                <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                  Cover Photography (Cloudinary)
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  <label className="inline-flex cursor-pointer items-center gap-2 border border-[#25231F] bg-white px-4 py-2.5 font-sans text-xs uppercase tracking-[0.18em] text-[#25231F] hover:bg-[#24231F] hover:text-white">
                    <Upload className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>
                      {uploadingTarget === "post"
                        ? "Uploading to Cloudinary..."
                        : "Upload Cover Image"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], "post")
                      }
                    />
                  </label>

                  {postForm.image && (
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-16 overflow-hidden border border-[#25231F]/15 bg-white">
                        <Image
                          src={postForm.image}
                          alt="Cover preview"
                          fill
                          sizes="64px"
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPostForm((prev) => ({ ...prev, image: "" }))
                        }
                        className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#9E4735] hover:opacity-75"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                  Short Excerpt (Journal Card Summary)
                </label>
                <textarea
                  rows={2}
                  value={postForm.excerpt}
                  onChange={(e) =>
                    setPostForm((prev) => ({ ...prev, excerpt: e.target.value }))
                  }
                  placeholder="2-sentence editorial summary displayed on the journal listing..."
                  className="mt-2 w-full border border-[#25231F]/20 bg-white px-4 py-3 font-sans text-sm text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-sans text-[11px] uppercase tracking-[0.2em] text-[#25231F]">
                  Blog Content * (Separate paragraphs with a blank line)
                </label>
                <textarea
                  rows={10}
                  required
                  value={postForm.content}
                  onChange={(e) =>
                    setPostForm((prev) => ({ ...prev, content: e.target.value }))
                  }
                  placeholder="Write the full article content here. Use blank lines between paragraphs..."
                  className="mt-2 w-full border border-[#25231F]/20 bg-white p-4 font-sans text-sm leading-relaxed text-[#25231F] focus:border-[#A18A6B] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={postSaving}
                  className="inline-flex items-center gap-2 bg-[#24231F] px-8 py-4 font-sans text-xs uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#A18A6B] disabled:opacity-50"
                >
                  <Save className="h-4 w-4" strokeWidth={1.5} />
                  <span>
                    {postSaving
                      ? "Saving..."
                      : editingSlug
                      ? "Update Blog Post"
                      : "Publish Blog Post"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 3: PROJECT ENQUIRIES INBOX */}
        {activeTab === "enquiries" && (
          <div className="mt-10 space-y-4">
            <h2 className="font-serif text-3xl font-light text-[#25231F]">
              Submitted Project Enquiries
            </h2>
            {cmsLoading && enquiries.length === 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="border border-[#25231F]/12 bg-[#F7F6F3] p-6 space-y-3"
                  >
                    <div className="nh-skeleton h-7 w-48" />
                    <div className="nh-skeleton h-4 w-64" />
                    <div className="nh-skeleton h-4 w-52" />
                    <div className="nh-skeleton h-12 w-full" />
                  </div>
                ))}
              </div>
            ) : enquiries.length === 0 ? (
              <div className="border border-[#25231F]/12 bg-[#F7F6F3] p-10 text-sm text-[#000000]">
                No project enquiries recorded yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {enquiries.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="border border-[#25231F]/12 bg-[#F7F6F3] p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-[#25231F]/10 pb-3">
                      <h3 className="font-serif text-2xl font-light text-[#25231F]">
                        {item.fullName}
                      </h3>
                      <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#A18A6B]">
                        {item.propertyType}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-[#000000]">
                      {item.email} · {item.phone}
                    </p>
                    <p className="font-sans text-xs text-[#000000]">
                      Location: {item.location} · Budget: {item.budget}
                    </p>
                    <p className="font-sans text-sm font-light leading-relaxed text-[#000000]">
                      {item.requirements}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
