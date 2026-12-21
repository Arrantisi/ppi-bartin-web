import { redirect } from "next/navigation";

import { DashboardTitle } from "@/components/dashboard/dashboard-title";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { getCurrentUserRole } from "@/server/actions/account";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PPI Bartin | Dashboard",
  description: "Dashboard PPI Bartin",
  openGraph: {
    title: "PPI Bartin | Dashboard",
    description: "Dashboard PPI Bartin",
    type: "website",
    images: [{
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "PPI Bartin",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PPI Bartin | Dashboard",
    description: "Dashboard PPI Bartin",
    images: ["/og-image.jpg"],
  },
};

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const role = await getCurrentUserRole();
  if (role !== "ADMIN") redirect("/home");

  return (
    <SidebarProvider className="bg-landing-bg text-landing-fg">
      <AppSidebar variant="floating" />
      <SidebarInset className="landing-grain relative isolate min-h-svh min-w-0 overflow-x-clip bg-landing-bg text-landing-fg">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 56% 42% at 14% 10%, color-mix(in srgb, var(--landing-burgundy-deep) 8%, transparent) 0%, transparent 72%), radial-gradient(ellipse 44% 38% at 88% 82%, color-mix(in srgb, var(--landing-lamp-glow) 3%, transparent) 0%, transparent 72%)",
          }}
        />
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-landing-border bg-landing-bg/85 backdrop-blur-md transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1 text-landing-fg hover:bg-landing-surface hover:text-landing-lamp-glow" />
            <Separator
              orientation="vertical"
              className="mr-2 bg-landing-border data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink
                    href="/dashboard"
                    className="font-mono text-xs uppercase tracking-[0.1em] text-landing-cream-muted hover:text-landing-fg"
                  >
                    Portal Admin
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden text-landing-cream-muted/60 md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-sm font-medium text-landing-fg">
                    <DashboardTitle />
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="relative z-10 min-w-0 flex-1 px-4 pt-4 pb-10 md:px-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;
