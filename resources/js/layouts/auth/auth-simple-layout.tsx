import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';
import { Card } from '@/components/ui/card';
import CIMSLogo from '/public/CIMS.png';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="bg-[#1f2d3d] flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
            <div className="w-full max-w-md"> {/* Increased max width from max-w-sm to max-w-md */}
                <Card className="min-h-[480px]"> {/* Added min height for the Card */}
                    <div className="flex flex-col gap-8">
                        <div className="flex flex-col items-center gap-4">
                            <Link href={route('home')} className="flex flex-col items-center gap-2 font-medium">
                                <div className="mb-1 flex h-20 items-center justify-center rounded-md">
                                    {/* <AppLogoIcon className="size-9 fill-current text-[var(--foreground)] dark:text-white" /> */}
                                    <img src={CIMSLogo} alt="CIMS Logo" className="h-20" />

                                </div>
                                <span className="sr-only">{title}</span>
                            </Link>

                            <div className="space-y-2 text-center">
                                <h1 className="text-xl font-medium">{title}</h1>
                                <p className="text-muted-foreground text-center text-sm">{description}</p>
                            </div>
                        </div>
                        {children}
                    </div>
                </Card>
            </div>
        </div>
    );
}
