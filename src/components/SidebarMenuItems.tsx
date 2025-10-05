'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface Props {
    path: string;
    //icon: JSX.Element; // estes es el original
    icon: ReactNode // esta es la solucion segun ia
    title: string;
    subTitle: string;
}

export const SidebarMenuItems = ({ path, icon, title, subTitle }: Props) => {

    const currenPath = usePathname();

    return (
        <Link 
            href={ path } 
            className={`
                w-full px-2 inline-flex space-x-2 items-center border-b border-slate-700 py-3 hover:bg-white/5 transition ease-linear duration-150
                ${ currenPath === path ? 'bg-blue-800': '' }
            `}>
            <div>
                <div>
                    { icon }
                </div>
            </div>
            <div className="flex flex-col">
                <span className="text-lg font-bold leading-5 text-white">{ title }</span>
                <span className="text-sm text-white/50 hidden md:block">{ subTitle }</span>
            </div>
        </Link>
    )
}

//bg-blue-800