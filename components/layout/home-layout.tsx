import NavMainEvent from "@/components/shared/navigation/nav-main-event";

export const HomeLayoutComponent = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div className="landing-grain relative isolate flex min-h-svh w-full flex-col bg-landing-bg text-landing-fg">
      {/* Cahaya ambient hangat di latar portal */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 58% 46% at 16% 14%, color-mix(in srgb, var(--landing-burgundy-deep) 20%, transparent) 0%, transparent 72%), radial-gradient(ellipse 46% 42% at 86% 78%, color-mix(in srgb, var(--landing-lamp-glow) 8%, transparent) 0%, transparent 72%)",
        }}
      />

      <NavMainEvent />

      <main className="relative z-10 mx-auto mt-4 mb-28 flex min-h-[calc(100svh-8rem)] w-full max-w-6xl flex-1 flex-col px-4 md:mt-0 md:mb-0 md:min-h-[calc(100svh-4rem)] md:px-6 md:pt-6 md:pb-12">
        {children}
      </main>
    </div>
  );
};
