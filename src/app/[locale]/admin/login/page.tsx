'use client';

import { useFormState } from 'react-dom';
import { loginAdmin } from '@/actions/auth';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [state, action] = useFormState(loginAdmin, null);
  const router = useRouter();
  // useFormState doesn't return isPending in older versions, but useFormStatus does.
  // However, for simplicity, we can ignore isPending or use useTransition if needed.
  // But wait, the previous code used isPending.
  // In React 18's useFormState (experimental) or the polyfill, it might not return isPending.
  // Actually, useFormState returns [state, dispatch].
  // To get pending state, we need useFormStatus inside the form.
  
  useEffect(() => {
    if (state?.success) {
      router.push('/admin');
    }
  }, [state, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Admin Login</h1>
        
        <form action={action} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter admin password"
            />
          </div>

          {state?.success === false && (
            <p className="text-red-500 text-sm">{state.message}</p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
