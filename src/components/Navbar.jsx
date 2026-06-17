"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { Button, Avatar } from "@heroui/react";
import { Bars, Xmark } from "@gravity-ui/icons";
// import { authClient } from "@/lib/auth-client"; // 👈 আপাতত কমেন্ট করে রাখা হলো
import { useRouter } from "next/navigation";

const Navbar = () => {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    // ----------------------------------------------------
    // 🔐 AUTHENTICATION STATE (TEMPORARY MOCK)
    // ----------------------------------------------------
    /* const { data: session } = authClient.useSession();
    const user = session?.user;
    */

    // স্ক্রিনশটের মতো Login/Register অবস্থা দেখার জন্য এটিকে true থেকে false করে টেস্ট করতে পারো
    const user = null; 

    // ----------------------------------------------------
    // 🔗 DYNAMIC NAVIGATION LINKS
    // ----------------------------------------------------
    const navLinks = useMemo(() => {
        const links = [
            { label: "Home", href: "/" },
            { label: "All Prompts", href: "/all-prompts" },
        ];

        if (user?.email) {
            const dashboardLinks = {
                user: '/dashboard/user',
                creator: '/dashboard/creator',
                admin: '/dashboard/admin'
            };
            
            links.push({
                label: 'Dashboard',
                href: dashboardLinks[user?.role || 'user']
            });
        }
        return links;
    }, [user]);

    // ----------------------------------------------------
    // 🚪 SIGNOUT LOGIC (COMMENTED FOR NOW)
    // ----------------------------------------------------
    const handleSignOut = async () => {
        console.log("Sign Out Clicked");
        /* await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/");
                }
            }
        });
        */
    };

    return (
        <nav className="w-full bg-[#030014] px-6 md:px-12 py-4 fixed top-0 z-50 border-b border-white/5 backdrop-blur-md">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

                {/* 🌌 Logo & Brand Name (তোমার স্ক্রিনশট অনুযায়ী হুবহু "AIverse") */}
                <Link href="/" className="flex items-center gap-2 group">
                    {/* স্ক্রিনশটের বেগুনি রঙের স্পার্ক/স্টার লোগো */}
                    <svg 
                        className="w-6 h-6 text-[#9333EA] transition-transform group-hover:scale-110" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                    >
                        <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
                    </svg>
                    <span className="text-white text-2xl font-bold tracking-tight">
                        AI<span className="text-[#38BDF8]">verse</span>
                    </span>
                </Link>

                {/* 🖥️ Desktop Menu (রাইট অ্যালাইন্ড - ঠিক স্ক্রিনশটের মতো) */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex items-center gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-[#94A3B8] text-[15px] font-medium hover:text-white transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Conditional Auth UI */}
                    {user ? (
                        <div className="flex items-center gap-4 border-l border-white/10 pl-6">
                            <Avatar size="sm" className="ring-1 ring-[#9333EA] h-8 w-8">
                                <Avatar.Image src={user?.image || "https://placehold.co/150"} alt={user?.name} />
                                <Avatar.Fallback>{user?.name?.slice(0, 2).toUpperCase()}</Avatar.Fallback>
                            </Avatar>
                            <Button
                                onClick={handleSignOut}
                                size="sm"
                                variant="bordered"
                                className="text-sm font-medium text-red-400 border-red-500/30 hover:bg-red-500/10 rounded-lg"
                            >
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 border-l border-white/10 pl-6">
                            {/* স্ক্রিনশটের বর্ডারওয়ালা লগইন বাটন */}
                            <Button
                                as={Link}
                                href="/login"
                                size="sm"
                                variant="bordered"
                                className="text-white border-white/20 hover:border-white/40 font-medium px-4 rounded-lg text-sm flex items-center gap-1.5 bg-[#09090b]"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                </svg>
                                Login
                            </Button>

                            {/* স্ক্রিনশটের আকর্ষণীয় পার্পল গ্রেডিয়েন্ট রেজিস্টার বাটন */}
                            <Button
                                as={Link}
                                href="/register"
                                size="sm"
                                className="bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white font-medium px-4 rounded-lg text-sm shadow-[0_0_15px_rgba(124,58,237,0.3)] flex items-center gap-1.5"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                Register
                            </Button>
                        </div>
                    )}
                </div>

                {/* 📱 Mobile Menu Hamburger */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
                    {isOpen ? <Xmark className="w-6 h-6" /> : <Bars className="w-6 h-6" />}
                </button>
            </div>

            {/* 📱 Mobile Dropdown Menu */}
            {isOpen && (
                <div className="md:hidden mt-4 bg-[#09090b] rounded-xl p-5 space-y-4 border border-white/10 animate-in fade-in slide-in-from-top-5 duration-200">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="block text-[#94A3B8] hover:text-white transition-colors font-medium"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}

                    <div className="w-full h-[1px] bg-white/5" />

                    {user ? (
                        <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center gap-3">
                                <Avatar size="sm" className="ring-1 ring-[#9333EA]">
                                    <Avatar.Image src={user?.image || "https://placehold.co/150"} alt={user?.name} />
                                </Avatar>
                                <span className="text-white text-sm font-medium">{user?.name}</span>
                            </div>
                            <Button
                                onClick={handleSignOut}
                                size="sm"
                                variant="light"
                                className="text-red-400"
                            >
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-3 pt-2">
                            <Button
                                as={Link}
                                href="/login"
                                variant="bordered"
                                className="w-full text-white border-white/10 text-sm font-medium"
                                onClick={() => setIsOpen(false)}
                            >
                                Login
                            </Button>
                            <Button
                                as={Link}
                                href="/register"
                                className="w-full bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white text-sm font-medium"
                                onClick={() => setIsOpen(false)}
                            >
                                Register
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;