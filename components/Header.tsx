import { Church, LogIn, LogOut } from 'lucide-react';
import { Suspense } from 'react';
import NavLinks from './NavLinks';
import { auth, signOut } from '@/auth';
import Link from 'next/link';
import HeaderDate from './HeaderDate';

export default async function Header() {
  const session = await auth();

  return (
    <header className="bg-[#1e3a5f] text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Church className="w-10 h-10 text-white" />
            <div>
              <h1 className="text-xl font-bold leading-tight">
                Cedar Hills Ward
              </h1>
              <p className="text-sm text-blue-200">
                Sacrament Meeting Planner
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <HeaderDate />
            {session?.user ? (
              <form action={async () => {
                'use server';
                await signOut({ redirectTo: '/' });
              }}>
                <button className="flex items-center gap-2 bg-red-500 text-white px-4 py-1.5 rounded-md font-bold hover:bg-red-600 transition">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 bg-yellow-400 text-blue-900 px-4 py-1.5 rounded-md font-bold hover:bg-yellow-300 transition"
              >
                <LogIn className="w-4 h-4" /> Sign In
              </Link>
            )}
          </div>
        </div>

        <nav className="mt-6 border-t border-blue-800/50 pt-3">
          <Suspense fallback={<div className="h-6"></div>}>
            <NavLinks isHeader={true} />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}