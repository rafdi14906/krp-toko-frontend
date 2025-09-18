'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/lib/api/auth';
import Button from '@/components/ui/Button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { login, isAuthenticated, isLoading: isAuthLoading } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // const data = await authService.login({ email, password });
      
      // Simpan token dan data user di context + localStorage
      // login(data.token, data.user, data.menus);
      
      // Redirect ke dashboard
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat login');
    } finally {
      setIsLoading(false);
    }
  };

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="flex items-center">
          <svg className="animate-spin h-8 w-8 mr-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-white">Memeriksa autentikasi...</span>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return null; // Atau tampilkan loading spinner
  }

  return (
    <div className="min-h-screen flex bg-gray-900">
      {/* Image Section */}
      <div className="hidden md:flex md:w-7/12 relative">
        <Image
          src="/assets/login/packaging_cover.webp"
          alt="Tape Production Machinery"
          fill
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent flex items-center pl-12">
          <div>
            <h1 className="text-5xl font-bold text-white mb-4">TAPE<span className="text-[#00a0e9]">CORE</span></h1>
            <p className="text-xl text-gray-300 max-w-md">Core Your Packaging Business</p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full md:w-5/12 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-gray-800 p-10 rounded-lg shadow-xl">
          <div className="text-center mb-10">
            <div className="mx-auto w-20 h-20 bg-[#002741] rounded-full flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white">Akses Sistem</h2>
            <p className="text-gray-400 mt-1">Masukkan detail login Anda</p>
          </div>
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 text-red-300 rounded-lg text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#00a0e9] focus:border-transparent text-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#00a0e9] focus:border-transparent text-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input type="checkbox" id="remember-dark" className="h-4 w-4 text-[#00a0e9] focus:ring-[#00a0e9] bg-gray-700 border-gray-600 rounded" />
                <label htmlFor="remember-dark" className="ml-2 text-sm text-gray-300">Ingat saya</label>
              </div>
              <a href="#" className="text-sm text-[#00a0e9] hover:underline">Lupa password?</a>
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-[#00a0e9] hover:bg-[#0088cc]"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Memproses...
                </span>
              ) : 'Masuk ke Sistem'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}