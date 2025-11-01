'use client';
import {Compass, Home, Map, MessageCircle} from 'lucide-react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';
import {cn} from '@/lib/utils';
import {SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem} from '@/components/ui/sidebar';

const menuItems = [
  {href: '/', label: 'Home', icon: Home},
  {href: '/recommendation', label: 'Recommendation', icon: Compass},
  {href: '/roadmap', label: 'Roadmap', icon: Map},
  {href: '/chatbot', label: 'Chatbot', icon: MessageCircle},
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10">
            <Compass className="h-6 w-6 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <h3 className={cn('text-lg font-semibold text-sidebar-foreground', 'group-data-[collapsible=icon]:hidden')}>
              CareerCompass
            </h3>
          </div>
        </div>
      </SidebarHeader>
      <SidebarMenu className="flex-1">
        {menuItems.map(item => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={item.label}
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <p className="text-xs text-sidebar-foreground/60">© {new Date().getFullYear()} CareerCompass</p>
      </SidebarFooter>
    </>
  );
}
