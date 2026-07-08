import { Suspense } from 'react';
import AuthForm from '@/components/AuthForm';

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-moon-ivory/50">載入註冊表單...</div>}>
      <AuthForm mode="register" />
    </Suspense>
  );
}
