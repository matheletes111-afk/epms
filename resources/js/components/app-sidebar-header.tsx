import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';
import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItemType[] }) {
    const [showMenu, setShowMenu] = useState(false);
    const cleanup = useMobileNavigation();

    //  Get logged-in user from Inertia props
    const { auth } = usePage().props as any;

    return (
        <header className="border-sidebar-border/50 flex h-16 shrink-0 items-center justify-between border-b px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            {/* Left Section: Sidebar trigger + breadcrumbs */}
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>

            {/* Right Section: Profile Dropdown */}
            <div className="relative">
                <div className="group inline-flex items-center cursor-pointer" onClick={() => setShowMenu(prev => !prev)}>
                    <img
                        src="https://icons.veryicon.com/png/o/miscellaneous/standard/avatar-15.png"
                        alt="User"
                        className="w-8 h-8 rounded-full border border-gray-300"
                    />
                    &nbsp;
                    <span className="font-medium text-sm text-gray-800">{auth?.user?.name ?? 'User'}</span>
                </div>

                {showMenu && (
                    <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-lg z-50">
                        <ul className="text-sm text-gray-700">
                            <li>
                                <a href="/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</a>
                            </li>
                            <li>
                                <Link className="block px-4 py-2 hover:bg-gray-100" method="post" href={route('logout')} as="button" onClick={cleanup}>
                                    Log out
                                </Link>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </header>
    );
}
