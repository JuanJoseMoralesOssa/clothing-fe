import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../hooks/useAuth';
import { loginSchema, type LoginFormData } from '../schemas/authSchemas';
import { Eye, EyeOff } from 'lucide-react';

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
  const { login, loginLoading, loginError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur', // Validate on blur for better UX
  });

  const onSubmit = (data: LoginFormData) => {
    login(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Iniciar Sesión
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            ¿No tienes cuenta?{' '}
            <Link 
              to="/register" 
              className="font-medium text-blue-600 hover:text-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            >
              Regístrate aquí
            </Link>
          </p>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {/* Server Error Alert - WCAG: role="alert" for screen readers */}
          {loginError && (
            <div 
              className="rounded-md bg-red-50 p-4 border border-red-200" 
              role="alert"
              aria-live="assertive"
            >
              <p className="text-sm text-red-800">
                Error al iniciar sesión. Verifica tus credenciales.
              </p>
            </div>
          )}

          <div className="space-y-4">
            {/* Email Field */}
            <div>
              <label 
                htmlFor="email" 
                className="block text-sm font-medium text-gray-700 mb-1"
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
                  appearance-none block w-full px-3 py-2 border rounded-md
                  placeholder-gray-400 text-gray-900
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black
                  sm:text-sm
                  ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'}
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
                className="block text-sm font-medium text-gray-700 mb-1"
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
                    appearance-none block w-full px-3 py-2 pr-10 border rounded-md
                    placeholder-gray-400 text-gray-900
                    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black
                    sm:text-sm
                    ${errors.password ? 'border-red-500 bg-red-50' : 'border-gray-300'}
                  `}
                  placeholder="••••••••"
                  {...register('password')}
                />
                {/* Show/Hide Password Toggle */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black rounded"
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
                  className="mt-1 text-sm text-red-600"
                  role="alert"
                >
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button - UX Spec: Primary CTA prominent, black accent */}
          {/* US-07: Button disabled until form is valid */}
          <div>
            <button
              type="submit"
              disabled={!isValid || loginLoading}
              className="
                group relative w-full flex justify-center py-2 px-4
                border border-transparent text-sm font-medium rounded-md
                text-white bg-black hover:bg-gray-800
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-colors duration-150
              "
              aria-busy={loginLoading}
            >
              {loginLoading ? 'Cargando...' : 'Iniciar Sesión'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
