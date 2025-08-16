"use client";

import {
  IconCamera,
  IconCameraSpark,
  IconFileAi,
  IconFileWord,
  IconListDetails,
  IconReport,
  IconSettings,
} from "@tabler/icons-react";

import { NavDocuments } from "@/components/layout/app-sidebar/components/nav-documents";
import { NavMain } from "@/components/layout/app-sidebar/components/nav-main";
import { NavSecondary } from "@/components/layout/app-sidebar/components/nav-secondary";
import { NavUser } from "@/components/layout/app-sidebar/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";

const data = {
  user: {
    name: "Usuário Tecon",
    email: "tecon@wilsonsons.com.br",
    avatar: "/img/squad-section/luandervargas.jpg",
  },
  navMain: [
    {
      title: "RTSP Streams",
      url: "/dashboard/rtsp-streams",
      icon: IconListDetails,
    },
    {
      title: "Testar com Imagem",
      url: "/dashboard/analyze-image",
      icon: IconCamera,
    },
    {
      title: "Testar com Vídeo",
      url: "/dashboard/analyze-video",
      icon: IconFileAi,
    },
     {
      title: "Testar com Webcam",
      url: "/dashboard/detect-webcam",
      icon: IconCameraSpark,
    },
  ],
  documents: [
    {
      name: "Histórico de Detecções",
      url: "/dashboard/documents/detection-history",
      icon: IconReport,
    },
    {
      name: "Gerar Relatório",
      url: "/dashboard/documents/generate-report",
      icon: IconFileWord,
    },
  ],
  navSecondary: [
    {
      title: "Configurações",
      url: "/dashboard/settings",
      icon: IconSettings,
    },
  ],
};

export const AppSidebar = ({
  ...props
}: React.ComponentProps<typeof Sidebar>) => {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Logo />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
};
