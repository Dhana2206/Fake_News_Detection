'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  ShieldCheck,
  Home,
  ScanSearch,
  Newspaper,
  Flame,
  FileText,
  BookOpen,
  HelpCircle,
  Database,
  MessageSquare,
  Info,
  Mail,
  LogOut,
  AtSign,
  Puzzle,
  Siren,
  FileLock,
} from 'lucide-react';

const menuItems = [
    {
        label: 'Dashboard',
        href: '/dashboard',
        icon: Home,
    },
    {
        label: 'Analysis Tools',
        isHeader: true,
    },
    {
        label: 'Deepfake Detector',
        href: '/deepfake-detector',
        icon: ScanSearch,
    },
    {
        label: 'Fake News Checker',
        href: '/fake-news-checker',
        icon: Newspaper,
    },
    {
        label: 'Live News Scanner',
        href: '/live-news-scanner',
        icon: Flame,
    },
    {
        label: 'Social Media Scanner',
        href: '/social-media-scanner',
        icon: AtSign,
    },
    {
        label: 'Alert System',
        href: '/alert-system',
        icon: Siren,
    },
    {
        label: 'Report Summary',
        href: '/report-summary',
        icon: FileText,
    },
    {
        label: 'Resources',
        isHeader: true,
    },
    {
        label: 'How It Works',
        href: '/how-it-works',
        icon: BookOpen,
    },
    {
        label: 'User Guide / FAQ',
        href: '/user-guide',
        icon: HelpCircle,
    },
    {
        label: 'Dataset & Sources',
        href: '/dataset-sources',
        icon: Database,
    },
    {
        label: 'Mobile & Extension',
        href: '/mobile-extension',
        icon: Puzzle,
    },
    {
        label: 'Blockchain Verification',
        href: '/blockchain-verification',
        icon: FileLock,
    },
    {
        label: 'Support',
        isHeader: true,
    },
    {
        label: 'Feedback',
        href: '/feedback',
        icon: MessageSquare,
    },
    {
        label: 'About Us',
        href: '/about-us',
        icon: Info,
    },
    {
        label: 'Contact',
        href: '/contact',
        icon: Mail,
    },
]

export function AppShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <SidebarProvider>
        <Sidebar>
            <SidebarHeader className="p-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                        <ShieldCheck />
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-lg font-semibold text-sidebar-foreground">Fake News Detection</h2>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent className="p-4 scrollbar-hide">
            <SidebarMenu>
                {menuItems.map((item, index) => (
                    item.isHeader ? (
                        <h3 key={index} className="px-2 pt-4 pb-2 text-sm font-semibold text-sidebar-foreground/70">{item.label}</h3>
                    ) : (
                        <SidebarMenuItem key={index}>
                            <Link href={item.href!} className="w-full">
                                <SidebarMenuButton
                                    isActive={pathname === item.href}
                                    className="w-full"
                                    >
                                    <item.icon className="h-5 w-5" />
                                    <span>{item.label}</span>
                                </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                    )
                ))}
            </SidebarMenu>
            </SidebarContent>
             <SidebarFooter className="p-4 mt-auto">
                <SidebarSeparator className="mb-4" />
                <SidebarMenuItem>
                    <Link href="/" className='w-full'>
                        <SidebarMenuButton className="w-full">
                            <LogOut className="h-5 w-5" />
                            <span>Sign Out</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            </SidebarFooter>
        </Sidebar>
        <SidebarInset>
            <header className="flex items-center justify-between p-4 border-b">
                <div className="flex items-center gap-4">
                  <SidebarTrigger />
                  <h1 className="text-xl font-semibold">
                      {menuItems.find(item => item.href === pathname)?.label || 'Dashboard'}
                  </h1>
                </div>
            </header>
            {children}
        </SidebarInset>
        </SidebarProvider>
    );
}
