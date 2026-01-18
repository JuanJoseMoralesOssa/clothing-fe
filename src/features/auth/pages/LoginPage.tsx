import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../hooks/useAuth'
import { loginSchema, type LoginFormData } from '../schemas/authSchemas'
import { Eye, EyeOff } from 'lucide-react'

/**
 * LoginPage - Implements UX Design Specification
 *
 * Design Principles Applied:
 * - Simplicidad: Solo email y contraseña
 * - Validación inline con Zod
 * - Errores claros y accionables (Heurística #9)
 * - Touch targets 44px+ (WCAG 2.5.5)
 * - Focus visible (WCAG 2.4.7)
 * - Submit button disabled until form is valid (US-07)
 * - Show/hide password toggle for better UX
 *
 * Colors from UX Spec:
 * - Primary CTA: bg-black (--color-accent)
 * - Error states: text-red-800 on bg-red-50 (--color-error)
 * - Links: text-blue-600 (--color-info)
 */
export const LoginPage = () => {
  const { login, loginLoading, loginError } = useAuth()
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur', // Validate on blur for better UX
  })

  const onSubmit = (data: LoginFormData) => {
    login(data)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8 sm:py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Iniciar Sesión
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            ¿No tienes cuenta?{' '}
            <Link
              to="/register"
              className="font-semibold text-blue-600 hover:text-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-sm"
            >
              Regístrate aquí
            </Link>
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-6 sm:p-8">
          <form className="space-y-5 sm:space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* Server Error Alert */}
            {loginError && (
              <div
                className="rounded-lg bg-red-50 p-4 border-l-4 border-red-500"
                role="alert"
                aria-live="assertive"
              >
                <p className="text-sm font-medium text-red-800">
                  Error al iniciar sesión. Verifica tus credenciales.
                </p>
              </div>
            )}

            <div className="space-y-5">
              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={`
                    block w-full px-4 py-3.5 border rounded-lg text-base text-gray-900
                    placeholder-gray-400 transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent
                    ${errors.email ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-300 hover:border-gray-400'}
                  `}
                  placeholder="tu@email.com"
                  {...register('email')}
                />
                {/* Inline Error Message - UX Spec: Validation inline */}
                {errors.email && (
                  <p
                    id="email-error"
                    className="mt-1 text-sm text-red-600"
                    role="alert"
                  >
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Contraseña
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    aria-invalid={errors.password ? 'true' : 'false'}
                    aria-describedby={errors.password ? 'password-error' : undefined}
                    className={`
                      block w-full px-4 py-3.5 pr-12 border rounded-lg text-base text-gray-900
                      placeholder-gray-400 transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent
                      ${errors.password ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-300 hover:border-gray-400'}
                    `}
                    placeholder="••••••••"
                    {...register('password')}
                  />
                  {/* Show/Hide Password Toggle */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none focus:text-gray-700 transition-colors"
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p
                    id="password-error"
                    className="mt-2 text-sm font-medium text-red-600"
                    role="alert"
                  >
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-1 sm:pt-2">
              <button
                type="submit"
                disabled={!isValid || loginLoading}
                className="
                  w-full flex justify-center items-center py-4 px-4
                  text-base sm:text-lg font-semibold rounded-lg
                  text-white bg-black hover:bg-gray-800 active:bg-gray-900
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-200 shadow-lg hover:shadow-xl
                  min-h-[48px]
                "
                aria-busy={loginLoading}
              >
                {loginLoading ? 'Cargando...' : 'Iniciar Sesión'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
