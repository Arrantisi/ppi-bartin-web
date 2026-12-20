"use client";

import { useMemo, useState } from "react";
import { ButtonCreate } from "@/components/buttons";
import { FrameNews } from "@/components/cards/card-news";
import { DataKosong } from "@/components/data-kosong";
import { ContentPagination } from "@/components/shared/content-pagination";
import {
  ContentSearch,
  ContentSearchEmpty,
} from "@/components/shared/content-search";
import { NewsEditorial } from "@/components/shared/news-editorial";
import { NewsCaratogorySkeleton } from "@/components/skeletons/news-catagory-skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useClientList } from "@/hooks/use-client-list";
import { useNews } from "@/hooks/use-news";
import { cn } from "@/lib/utils";
import type { TgetNews } from "@/server/data/news";

const catagoryTrigger = [
  { ctg: "all", label: "Semua" },
  { ctg: "beasiswa", label: "Beasiswa" },
  { ctg: "kegiatan", label: "Kegiatan" },
  { ctg: "berita-utama", label: "Berita Utama" },
  { ctg: "kabar-kampus", label: "Kabar Kampus" },
  { ctg: "prestasi", label: "Prestasi" },
  { ctg: "artikel", label: "Artikel" },
  { ctg: "pengumuman", label: "Pengumuman" },
];

const getNewsSearchText = (news: TgetNews) =>
  `${news.judul} ${news.catagory} ${news.slug} ${news.desckripsi} ${news.creator.name}`;

const BeritaCatagory = () => {
  const { data, isLoading } = useNews();
  const [activeCategory, setActiveCategory] = useState("all");

  const categoryItems = useMemo(() => {
    if (!data) return [];
    return activeCategory === "all"
      ? data
      : data.filter((news) => news.catagory === activeCategory);
  }, [data, activeCategory]);

  const list = useClientList({
    items: categoryItems,
    getSearchText: getNewsSearchText,
    pageSize: 10,
  });

  if (isLoading) {
    return (
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <NewsCaratogorySkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return <DataKosong href="/home/berita/create" catagory="Berita" />;
  }

  const showEditorial =
    !list.query && activeCategory === "all" && list.pageItems.length > 0;

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <ContentSearch
          value={list.query}
          onChange={list.setQuery}
          placeholder="Cari judul, kategori, atau topik berita..."
          label="Cari berita"
        />
        <ButtonCreate catagory="berita" />
      </div>

      <Tabs
        value={activeCategory}
        onValueChange={(value) => {
          setActiveCategory(value);
          list.setPage(1);
        }}
        className="mt-4 w-full"
      >
        <div className="w-full overflow-x-auto overflow-y-hidden scrollbar-none">
          <TabsList className="flex h-auto w-max gap-1 rounded-full border border-landing-border bg-landing-surface/80 p-1">
            {catagoryTrigger.map((item) => {
              const isSelected = activeCategory === item.ctg;

              return (
                <TabsTrigger
                  key={item.ctg}
                  value={item.ctg}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-transparent px-3.5 py-1.5 text-xs font-medium transition-colors",
                    "text-landing-cream-muted hover:text-landing-fg",
                    "data-[state=active]:border-landing-burgundy data-[state=active]:bg-landing-burgundy data-[state=active]:text-landing-cream",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      isSelected
                        ? "bg-landing-lamp-bright"
                        : "bg-landing-lamp-glow/60",
                    )}
                  />
                  {item.label}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        <TabsContent value={activeCategory} className="mt-5">
          {showEditorial ? (
            <NewsEditorial items={list.pageItems} hrefBase="/home/berita" />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {list.pageItems.map((news) => (
                <FrameNews key={news.slug} {...news} hrefBase="/home/berita" />
              ))}
            </div>
          )}
          {list.pageItems.length === 0 && (
            <ContentSearchEmpty
              query={list.query}
              label="berita"
              onReset={list.resetQuery}
            />
          )}
        </TabsContent>
      </Tabs>

      <ContentPagination
        page={list.page}
        totalPages={list.totalPages}
        onNavigate={list.setPage}
        label="Navigasi halaman berita"
      />
    </>
  );
};

export default BeritaCatagory;
