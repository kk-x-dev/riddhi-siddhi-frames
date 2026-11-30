"use client";

import { Suspense, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FrameItemCard from "@/components/FrameItemCard";
import FrameItemDetail from "@/components/FrameItemDetail";
import OrderForm from "@/components/OrderForm";
import type { Group } from "@/types/group";
import type { FrameItem } from "@/types/item";
import type { Product } from "@/types/product";

export default function GroupDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12">
          <div className="h-9 w-64 bg-[#EDE8DC] animate-pulse" />
        </div>
      }
    >
      <GroupDetailContent />
    </Suspense>
  );
}

function GroupDetailContent() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ? decodeURIComponent(params.slug) : "";

  const [group, setGroup] = useState<Group | null>(null);
  const [items, setItems] = useState<FrameItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadedSlug, setLoadedSlug] = useState("");
  const [error, setError] = useState("");
  const [viewingItem, setViewingItem] = useState<FrameItem | null>(null);
  const [orderingItem, setOrderingItem] = useState<FrameItem | null>(null);

  useEffect(() => {
    if (!slug) return;
    let active = true;

    async function loadGroup() {
      try {
        const res = await fetch(`/api/groups/${encodeURIComponent(slug)}`, {
          cache: "no-store",
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          group?: Group;
          items?: FrameItem[];
        };
        if (!active) return;

        if (
          !res.ok ||
          !data.ok ||
          !data.group ||
          !Array.isArray(data.items)
        ) {
          setError(data.error || "Group not found.");
          return;
        }

        setError("");
        setGroup(data.group);
        setItems(data.items);
      } catch (err) {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Failed to load group details."
        );
      } finally {
        if (active) {
          setLoading(false);
          setLoadedSlug(slug);
        }
      }
    }

    void loadGroup();
    return () => {
      active = false;
    };
  }, [slug]);

  const pageLoading = loading || loadedSlug !== slug;

  const orderProduct: Product | null = orderingItem
    ? {
        id: orderingItem._id,
        name: orderingItem.name,
        description: orderingItem.description,
        image: orderingItem.image,
        sizes: [orderingItem.size],
        price: String(orderingItem.price),
      }
    : null;

  const handleWhatsAppChat = useCallback(async () => {
    try {
      const response = await fetch("/api/whatsapp-order");
      const data = await response.json();
      if (data.url) {
        window.open(data.url, "_blank");
      }
    } catch {
      console.error("Could not fetch WhatsApp URL");
    }
  }, []);

  return (
    <>
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
          <Link
            href="/#collection"
            className="inline-flex items-center gap-2 text-sm text-secondary hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Collections</span>
          </Link>

          {pageLoading ? (
            <div className="space-y-8 py-4">
              <div className="h-24 animate-pulse border border-border bg-[#EDE8DC]" />
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="animate-pulse border border-border bg-card"
                  >
                    <div className="aspect-[3/4] bg-[#EDE8DC]" />
                    <div className="space-y-3 p-3 md:p-4">
                      <div className="h-4 w-3/4 bg-[#EDE8DC]" />
                      <div className="h-4 w-1/3 bg-[#EDE8DC]" />
                      <div className="h-9 bg-[#EDE8DC]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : error || !group ? (
            <div className="border border-border bg-card p-8 text-center">
              <h1 className="text-2xl font-bold mb-2">Group Not Found</h1>
              <p className="text-sm text-secondary mb-6">
                {error || "This collection group could not be found."}
              </p>
              <Link
                href="/#collection"
                className="inline-block bg-btn text-btn-text px-6 py-2.5 text-sm hover:bg-foreground transition-colors"
              >
                View All Collections
              </Link>
            </div>
          ) : (
            <>
              <header className="mb-8 border border-border bg-card p-6 text-center sm:p-8 md:mb-10 md:p-12">
                <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
                  {group.name}
                </h1>
                {group.description && (
                  <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-secondary md:text-base">
                    {group.description}
                  </p>
                )}
              </header>

              {items.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
                  {items.map((item, index) => (
                    <FrameItemCard
                      key={item._id}
                      item={item}
                      index={index}
                      onBuy={setOrderingItem}
                      onView={setViewingItem}
                    />
                  ))}
                </div>
              ) : (
                <div className="border border-dashed border-border bg-card px-6 py-14 text-center">
                  <p className="text-sm text-secondary">
                    No items are available in this group yet.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {viewingItem && (
        <FrameItemDetail
          item={viewingItem}
          onClose={() => setViewingItem(null)}
        />
      )}
      {orderProduct && (
        <OrderForm
          key={orderingItem?._id}
          selectedProduct={orderProduct}
          onClose={() => setOrderingItem(null)}
        />
      )}

      <Footer onWhatsAppClick={handleWhatsAppChat} />
    </>
  );
}
