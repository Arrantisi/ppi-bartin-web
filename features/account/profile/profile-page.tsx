"use client";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { useProfileUser } from "@/hooks/use-users";
import { HeaderBand } from "./header-band";
import { TabsSection } from "./tabs-section";
import { Skeleton } from "@/components/ui/skeleton";

const ProfilePageSkeleton = () => (
  <HomeLayoutComponent>
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 border-b border-landing-border pb-6 md:flex-row md:items-center md:gap-6">
        <Skeleton className="mx-auto size-20 shrink-0 rounded-full bg-landing-fg/10 md:mx-0" />
        <div className="flex flex-1 flex-col items-center gap-2.5 md:items-start">
          <Skeleton className="h-5 w-36 rounded-full bg-landing-fg/10" />
          <Skeleton className="h-8 w-52 rounded-xl bg-landing-fg/10" />
          <Skeleton className="h-4 w-40 bg-landing-fg/10" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-32 rounded-full bg-landing-fg/10" />
            <Skeleton className="h-6 w-24 rounded-full bg-landing-fg/10" />
          </div>
        </div>
      </div>
      <div className="flex gap-6 border-b border-landing-border pb-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-5 w-20 rounded-md bg-landing-fg/10" />
        ))}
      </div>
    </div>
  </HomeLayoutComponent>
);

const ProfilePage = () => {
  const { data: user, isLoading } = useProfileUser();

  if (isLoading) return <ProfilePageSkeleton />;

  if (!user) return null;

  return (
    <HomeLayoutComponent>
        <HeaderBand user={user} />
        <TabsSection user={user} />
    </HomeLayoutComponent>
  );
};

export default ProfilePage;
