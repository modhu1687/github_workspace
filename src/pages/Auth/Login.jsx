import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const result = login(form)
    if (!result.ok) {
      setError(result.error)
      return
    }
    const redirectTo = location.state?.from?.pathname || '/dashboard'
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2.5 mb-8 justify-center">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-display font-bold">G</div>
          <span className="font-display font-bold text-lg text-slate-900 dark:text-slate-100">GitHub Workspace</span>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <h1 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100 mb-1">Welcome back</h1>
          <p className="text-sm text-slate-400 mb-5">Sign in to continue to your workspace.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
            <Input
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
            />
            {error && <p className="text-xs text-rose-500">{error}</p>}
            <Button type="submit" className="w-full mt-1">Sign in</Button>
          </form>

          <p className="text-sm text-slate-400 text-center mt-5">
            Don't have an account?{' '}
            <Link to="/register" className="text-indigo-500 hover:underline">Create one</Link>
          </p>
        </div>
        <p className="text-xs text-slate-400 text-center mt-4">
          This uses a local, simulated login — no real credentials are sent anywhere.
        </p>
      </div>
    </div>
  )
}
