"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import type { TgetProfileUser } from "@/server/data/users";
import { TabProfil } from "./tab-profil";
import { TabKegiatan } from "./tab-kegiatan";
import { TabPengaturan } from "./tab-pengaturan";

type Props = {
  user: NonNullable<TgetProfileUser>;
};

const profileTabTriggerClass =
  "flex-none rounded-none border-0 bg-transparent px-1 pt-1.5 pb-3 text-sm font-medium text-landing-cream-muted transition-colors hover:text-landing-fg data-active:bg-transparent data-active:font-semibold data-active:text-landing-fg after:inset-x-0 after:bottom-0! after:h-0.5 after:rounded-full after:bg-landing-burgundy dark:data-active:bg-transparent";

export const TabsSection = ({ user }: Props) => {
  return (
    <Tabs defaultValue="kegiatan" className="mt-6 w-full overflow-hidden">
      <TabsList
        variant="line"
        className="flex h-auto w-full flex-nowrap justify-start gap-6 overflow-x-auto rounded-none border-b border-landing-border bg-transparent p-0 scrollbar-none"
      >
        <TabsTrigger value="profil" className={profileTabTriggerClass}>
          Profil
        </TabsTrigger>
        <TabsTrigger value="kegiatan" className={profileTabTriggerClass}>
          Kegiatan
        </TabsTrigger>
        <TabsTrigger value="pengaturan" className={profileTabTriggerClass}>
          Pengaturan
        </TabsTrigger>
      </TabsList>

      <TabsContent value="profil">
        <TabProfil user={user} />
      </TabsContent>

      <TabsContent value="kegiatan">
        <TabKegiatan user={user} />
      </TabsContent>

      <TabsContent value="pengaturan">
        <TabPengaturan user={user} />
      </TabsContent>
    </Tabs>
  );
};
