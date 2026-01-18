import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../hooks/useAuth'
import { registerSchema, type RegisterFormData } from '../schemas/authSchemas'
import { Eye, EyeOff } from 'lucide-react'

/**
 * Password strength calculator
 */
const getPasswordStrength = (password: string): { strength: number; label: string; color: string } => {
  if (!password) return { strength: 0, label: '', color: '' }

  let strength = 0

  // Length check
  if (password.length >= 6) strength += 1
  if (password.length >= 10) strength += 1

  // Character variety
  if (/[a-z]/.test(password)) strength += 1
  if (/[A-Z]/.test(password)) strength += 1
  if (/[0-9]/.test(password)) strength += 1
  if (/[^a-zA-Z0-9]/.test(password)) strength += 1

  // Map strength to label and color
  if (strength <= 2) return { strength, label: 'Débil', color: 'bg-red-500' }
  if (strength <= 4) return { strength, label: 'Media', color: 'bg-yellow-500' }
  return { strength, label: 'Fuerte', color: 'bg-green-500' }
}

/**
 * RegisterPage - Implements UX Design Specification
 *
 * Design Principles Applied:
 * - Campos mínimos necesarios (UX Spec: Prevenir fricción)
 * - Validación inline con Zod (Heurística #5: Prevención de errores)
 * - Mensajes de error claros y accionables (Heurística #9)
 * - Touch targets 44px+ (WCAG 2.5.5)
 * - Focus visible (WCAG 2.4.7)
 * - Autofill habilitado con autocomplete attributes
 * - Submit button disabled until form is valid (US-07)
 * - Password strength indicator for better security
 * - Show/hide password toggle for better UX
 *
 * Fields:
 * - Nombre completo (required)
 * - Email (required)
 * - Teléfono (optional) - siguiendo UX Spec "campos mínimos"
 * - Contraseña (required, min 6 chars)
 *
 * Colors from UX Spec:
 * - Primary CTA: bg-black (--color-accent)
 * - Error states: text-red-800 on bg-red-50 (--color-error)
 * - Links: text-blue-600 (--color-info)
 */
export const RegisterPage = () => {
  const { register: registerUser, registerLoading, registerError } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [passwordValue, setPasswordValue] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur', // Validate on blur for better UX
  })

  const passwordStrength = useMemo(() => getPasswordStrength(passwordValue), [passwordValue])

  const onSubmit = (data: RegisterFormData) => {
    registerUser({
      full_name: data.full_name,
      email: data.email,
      password: data.password,
      phone: data.phone || undefined,
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8 sm:py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Crear Cuenta
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            ¿Ya tienes cuenta?{' '}
            <Link
              to="/login"
              className="font-semibold text-blue-600 hover:text-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-sm"
            >
              Inicia sesión aquí
            </Link>
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-6 sm:p-8">
          <form className="space-y-5 sm:space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* Server Error Alert */}
            {registerError && (
              <div
                className="rounded-lg bg-red-50 p-4 border-l-4 border-red-500"
                role="alert"
                aria-live="assertive"
              >
                <p className="text-sm font-medium text-red-800">
                  Error al crear la cuenta. Verifica que el email no esté registrado.
                </p>
              </div>
            )}

            <div className="space-y-5">
              {/* Full Name Field */}
              <div>
                <label
                  htmlFor="full-name"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Nombre completo *
                </label>
                <input
                  id="full-name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={errors.full_name ? 'true' : 'false'}
                  aria-describedby={errors.full_name ? 'full-name-error' : undefined}
                  className={`
                    block w-full px-4 py-3.5 border rounded-lg text-base text-gray-900
                    placeholder-gray-400 transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent
                    ${errors.full_name ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-300 hover:border-gray-400'}
                  `}
                  placeholder="Carolina López"
                  {...register('full_name')}
                />
                {errors.full_name && (
                  <p
                    id="full-name-error"
                    className="mt-2 text-sm font-medium text-red-600"
                    role="alert"
                  >
                    {errors.full_name.message}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email *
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
                {errors.email && (
                  <p
                    id="email-error"
                    className="mt-2 text-sm font-medium text-red-600"
                    role="alert"
                  >
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone Field (Optional) */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Teléfono / WhatsApp <span className="text-gray-500 font-normal">(opcional)</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  aria-invalid={errors.phone ? 'true' : 'false'}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  className={`
                    block w-full px-4 py-3.5 border rounded-lg text-base text-gray-900
                    placeholder-gray-400 transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent
                    ${errors.phone ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-300 hover:border-gray-400'}
                  `}
                  placeholder="+57 300 123 4567"
                  {...register('phone')}
                />
                {errors.phone && (
                  <p
                    id="phone-error"
                    className="mt-2 text-sm font-medium text-red-600"
                    role="alert"
                  >
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Contraseña *
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    aria-invalid={errors.password ? 'true' : 'false'}
                    aria-describedby={errors.password ? 'password-error' : 'password-hint'}
                    className={`
                      block w-full px-4 py-3.5 pr-12 border rounded-lg text-base text-gray-900
                      placeholder-gray-400 transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent
                      ${errors.password ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-300 hover:border-gray-400'}
                    `}
                    placeholder="••••••••"
                    {...register('password', {
                      onChange: (e) => setPasswordValue(e.target.value)
                    })}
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

                {/* Password Strength Indicator */}
                {passwordValue && !errors.password && (
                  <div className="mt-3">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${passwordStrength.color}`}
                          style={{ width: `${(passwordStrength.strength / 6) * 100}%` }}
                          role="progressbar"
                          aria-valuenow={passwordStrength.strength}
                          aria-valuemin={0}
                          aria-valuemax={6}
                          aria-label="Fortaleza de la contraseña"
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-700 min-w-[65px]">
                        {passwordStrength.label}
                      </span>
                    </div>
                  </div>
                )}

                {errors.password ? (
                  <p
                    id="password-error"
                    className="mt-2 text-sm font-medium text-red-600"
                    role="alert"
                  >
                    {errors.password.message}
                  </p>
                ) : (
                  <p
                    id="password-hint"
                    className="mt-2 text-sm text-gray-500"
                  >
                    Mínimo 6 caracteres. Usa mayúsculas, números y símbolos para mayor seguridad.
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-1 sm:pt-2">
              <button
                type="submit"
                disabled={!isValid || registerLoading}
                className="
                  w-full flex justify-center items-center py-4 px-4
                  text-base sm:text-lg font-semibold rounded-lg
                  text-white bg-black hover:bg-gray-800 active:bg-gray-900
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-200 shadow-lg hover:shadow-xl
                  min-h-[48px]
                "
                aria-busy={registerLoading}
              >
                {registerLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
