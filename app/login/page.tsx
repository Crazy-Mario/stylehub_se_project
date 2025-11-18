import Link from 'next/link'
import LoginForm from '@/components/auth-forms/login-form'

export const metadata = {
  title: 'Login - StyleHub',
  description: 'Log in to your StyleHub account',
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/50 px-4">
      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-xl shadow-lg p-8">
          <Link href="/" className="text-2xl font-bold text-primary mb-8 block text-center">
            StyleHub
          </Link>

          <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
            Welcome Back
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Log in to your account to continue shopping
          </p>

          <LoginForm />
        </div>
      </div>
    </div>
  )
}
