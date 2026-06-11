import { useState } from 'react';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Folder, LayoutGrid, List } from 'lucide-react';
import AppLogo from './app-logo';

// All navigation items
const allNavItems: NavItem[] = [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutGrid },
    { title: 'Five Year Plan', url: '/five-year-plans', icon: List },
    { title: 'Financial Year', url: '/financial-years', icon: List },
    { title: 'Departments', url: '/departments', icon: List },
    { title: 'Divisions', url: '/divisions', icon: List },
    { title: 'Designations', url: '/designations', icon: List },
    { title: 'Permissions', url: '/permissions', icon: List },
    { title: 'Menus', url: '/menus', icon: List },
    { title: 'Sub-Menus', url: '/submenus', icon: List },
    { title: "Status Value Scale", url: "/performance-status-scales", icon: List },
    { title: 'Users', url: '/users', icon: List },

    {
        title: "Strategy Management",
        url: "#",
        icon: List,
        children: [
            { title: "Create Strategy Plan", url: "/create-strategy-plan", icon: List },
            { title: "Strategy Plan", url: "/strategy-plans/report/generate", icon: List },
            { title: "Strategy Progress Update", url: "/strategy-update", icon: List },
            { title: 'Strategy Plan Report', url: '/strategy-plans/details-with-pie/generate', icon: List }

        ],
    },
    {
        title: "Annual Performance Management",
        url: "#",
        icon: List,
        children: [
            { title: "Create Annual Performance Dashboard ", url: "/performance-dashboard", icon: List },
            { title: "View Annual Performance Dashboard", url: "/performance-plans-approval", icon: List },
             { title: "Regular Progress Update", url: "/performance-update", icon: List },
            { title: "Progress Update for Review ", url: "/performance-review", icon: List },
            { title: "Performance Endorsement", url: "/performance-review-approval", icon: List },
            { title: "Annual Performance Status", url: "/performance-status", icon: List },
            { title: 'Annual Performance Report', url: '/performance-plans/details-with-pie/generate', icon: List },
        ],
    },
    {
        title: "Performance Management",
        url: "#",
        icon: List,
       
    },
    { title: 'Performance Plan Report', url: '/performance-plans/report/generate', icon: List },
    {
        title: "National Integrity Assessment",
        url: "#",
        icon: List,
        children: [
            { title: "National Integrity Assessment List", url: "/national-integrity-assessments", icon: List },
            { title: "Agency NIA Scores", url: "/agency-nia-scores", icon: List },
        ],
    },
    { title: 'Journal Published', url: '/journals-published', icon: List },
    { title: 'Scoping Studies', url: '/scoping-studies', icon: List },

    {
        title: "Corruption Perception Index Score",
        url: "#",
        icon: List,
        children: [
            { title: "Corruption Perception Index Score List", url: "/corruption-index", icon: List },
            { title: "Data Sources", url: "/corruption-index-data-sources", icon: List },
        ],
    },
    {
        title: "Corruption Risk Management Records",
        url: "#",
        icon: List,
        children: [
            { title: "Corruption Risk Management Records List", url: "/corruption-risk-management", icon: List },
            { title: "Recommendations", url: "/corruption-index-data-sources", icon: List },
            { title: "CRM Compliance", url: "/corruption-index-data-sources", icon: List },
        ],
    },
    {
        title: "Interactive Session Record",
        url: "#",
        icon: List,
        children: [
            { title: "Interactive Session Record List", url: "/interactive-sessions", icon: List },
            { title: "Participants", url: "/admin/participants", icon: List },
        ],
    },
    {
        title: "Thematic Session",
        url: "#",
        icon: List,
        children: [
            { title: "Thematic Session List", url: "/thematic-sessions", icon: List },
            { title: "Participants", url: "/admin/thematic-participants", icon: List },
        ],
    },
    {
        title: 'Training of Trainers',
        url: '/training-of-trainers',
        icon: List,
        children: [
            { title: "Training of Trainers List", url: "/training-of-trainers", icon: List },
            { title: "Training Participants", url: "/admin/training-of-trainers", icon: List },
        ],
    },
    {
        title: 'Integrity Clubs',
        url: '/integrity-programs',
        icon: List,
        children: [
            { title: "Integrity Clubs List", url: "/integrity-programs", icon: List },
            { title: "Integrity Clubs Participants", url: "/admin/club-members-participants", icon: List },
        ],
    },
    {
        title: 'eLearning',
        url: '/courses',
        icon: List,
        children: [
            { title: "eLearning List", url: "/courses", icon: List },
            { title: "eLearning Participants", url: "/admin/elearning-participants", icon: List },
        ],
    },
    {
        title: 'Business Integrity',
        url: '/business-integrities',
        icon: List,
        children: [
            { title: "Business Integrity List", url: "/business-integrities", icon: List },
            { title: "Business Participants", url: "/admin/business-participants", icon: List },
        ],
    },
    {
        title: 'Cso Management',
        url: '/cso-management',
        icon: List,
        children: [
            { title: "Cso Management List", url: "/cso-management", icon: List },
            { title: "Cso Participants", url: "/admin/cso-participants", icon: List },
        ],
    },
    {
        title: 'Media Integrities',
        url: '/media-integrities',
        icon: List,
        children: [
            { title: "Media Integrities List", url: "/media-integrities", icon: List },
            { title: "Media Participants", url: "/admin/media-participants", icon: List },
        ],
    },
    { title: 'HR Strength', url: '/hr-strengths', icon: List },
    { title: 'Moderation', url: '/moderations', icon: List },
     { title: 'Assesments', url: '/assessments', icon: List },
     { title: 'ACA', url: '/export-data', icon: List },
     { title: 'Agency Performance', url: '/dashboard/agency-performance/strategy', icon: List },
     { title: 'Departmental Performance', url: '/dashboard/department-performance', icon: List },
     { title: 'Budget Update', url: '/budget/create', icon: List },
     { title: 'Budget Utilization', url: '/budget-utilization/create', icon: List },
     { title: 'Budget Status', url: '/budget-status', icon: List },
     { title: 'Department Wise Budget Utilization', url: '/department-budget-utilization', icon: List },
     { title: 'Research Report', url: '/research-reports', icon: List },
     { title: 'System Study Reports', url: '/system-study-reports', icon: List },
     { title: 'Scoping Study Reports', url: '/scoping-study-reports', icon: List },
     { title: 'Asset Declaration Reports', url: '/asset-declaration-reports', icon: List },
     { title: 'Complaints Reports', url: '/complaints-reports', icon: List },
     { title: 'Integrity Vetting Report', url: '/integrity-vetting-reports', icon: List },
     { title: 'Case Investigation Report', url: '/case-investigation-reports', icon: List },
];

const footerNavItems: NavItem[] = [
    { title: 'Repository', url: 'https://github.com/laravel/react-starter-kit', icon: Folder },
    { title: 'Documentation', url: 'https://laravel.com/docs/starter-kits', icon: BookOpen },
];

export function AppSidebar() {
    const { props } = usePage();
    const authUser = props.auth?.user;
    const { setOpen, setOpenMobile, isMobile } = useSidebar();

    const permissions = authUser?.role?.permissions || [];

    const normalize = (str: string): string => str.trim().toLowerCase();
    const allowedMenus = new Set<string>();
    const allowedSubMenus = new Set<string>();

    permissions.forEach((perm: any) => {
        if (perm.menu?.menu_label) {
            allowedMenus.add(normalize(perm.menu.menu_label));
        }
        if (perm.sub_menu?.sub_menu_label) {
            allowedSubMenus.add(normalize(perm.sub_menu.sub_menu_label));
        }
    });

    const mainNavItems = allNavItems
        .map(item => {
            if (item.children) {
                const filteredChildren = item.children.filter(child =>
                    allowedSubMenus.has(normalize(child.title))
                );
                if (allowedMenus.has(normalize(item.title)) || filteredChildren.length > 0) {
                    return {
                        ...item,
                        children: filteredChildren,
                    };
                }
                return null;
            } else {
                return allowedMenus.has(normalize(item.title)) ? item : null;
            }
        })
        .filter(Boolean);

    const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

    const toggleMenu = (title: string) => {
        setOpenMenus((prev) => ({
            ...prev,
            [title]: !prev[title],
        }));
    };

    const handleItemClick = () => {
        if (isMobile) {
            setOpenMobile(false);
        } else {
            setOpen(false);
        }
    };

    return (
        <Sidebar collapsible="icon" variant="inset" className="text-xs">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch onClick={handleItemClick}>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarMenu className="!text-xs">
                    {mainNavItems.map((item) => (
                        <SidebarMenuItem key={item.title} className="!text-xs">
                            {item.children ? (
                                <>
                                    <SidebarMenuButton
                                        className="!text-xs"
                                        onClick={() => toggleMenu(item.title)}
                                    >
                                        <div className="flex items-center gap-2 justify-between w-full">
                                            <span className="flex items-center gap-2">
                                                <item.icon className="w-5 h-5 shrink-0" />
                                                {item.title}
                                            </span>
                                            <span>{openMenus[item.title] ? '▾' : '▸'}</span>
                                        </div>
                                    </SidebarMenuButton>
                                    {openMenus[item.title] && (
                                        <SidebarMenuSub className="!text-xs ml-6">
                                            {item.children.map((child) => (
                                                <SidebarMenuSubItem key={child.url} className="!text-xs">
                                                    <SidebarMenuButton asChild className="!text-xs">
                                                        <Link href={child.url} prefetch onClick={handleItemClick}>
                                                            <span className="flex items-center gap-2">
                                                                <child.icon className="w-4 h-4 shrink-0" />
                                                                {child.title}
                                                            </span>
                                                        </Link>
                                                    </SidebarMenuButton>
                                                </SidebarMenuSubItem>
                                            ))}
                                        </SidebarMenuSub>
                                    )}
                                </>
                            ) : (
                                <SidebarMenuButton asChild className="!text-xs">
                                    <Link href={item.url} prefetch onClick={handleItemClick}>
                                        <span className="flex items-center gap-2">
                                            <item.icon className="w-5 h-5 shrink-0" />
                                            {item.title}
                                        </span>
                                    </Link>
                                </SidebarMenuButton>
                            )}
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
