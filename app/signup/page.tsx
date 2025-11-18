import Link from 'next/link'
import SignupForm from '@/components/auth-forms/signup-form'

export const metadata = {
  title: 'Sign Up - StyleHub',
  description: 'Create a new StyleHub account',
}

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/50 px-4">
      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-xl shadow-lg p-8">
          <Link href="/" className="text-2xl font-bold text-primary mb-8 block text-center">
            StyleHub
          </Link>

          <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
            Create Account
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Join us and discover amazing styles
          </p>

          <SignupForm />
        </div>
      </div>
    </div>
  )
}
