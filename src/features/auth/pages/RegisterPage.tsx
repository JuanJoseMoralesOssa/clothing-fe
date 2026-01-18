import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../hooks/useAuth';
import { registerSchema, type RegisterFormData } from '../schemas/authSchemas';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Password strength calculator
 */
const getPasswordStrength = (password: string): { strength: number; label: string; color: string } => {
  if (!password) return { strength: 0, label: '', color: '' };
  
  let strength = 0;
  
  // Length check
  if (password.length >= 6) strength += 1;
  if (password.length >= 10) strength += 1;
  
  // Character variety
  if (/[a-z]/.test(password)) strength += 1;
  if (/[A-Z]/.test(password)) strength += 1;
  if (/[0-9]/.test(password)) strength += 1;
  if (/[^a-zA-Z0-9]/.test(password)) strength += 1;
  
  // Map strength to label and color
  if (strength <= 2) return { strength, label: 'Débil', color: 'bg-red-500' };
  if (strength <= 4) return { strength, label: 'Media', color: 'bg-yellow-500' };
  return { strength, label: 'Fuerte', color: 'bg-green-500' };
};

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
  const { register: registerUser, registerLoading, registerError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [passwordValue, setPasswordValue] = useState('');
  
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur', // Validate on blur for better UX
  });
  
  const passwordStrength = useMemo(() => getPasswordStrength(passwordValue), [passwordValue]);

  const onSubmit = (data: RegisterFormData) => {
    registerUser({
      full_name: data.full_name,
      email: data.email,
      password: data.password,
      phone: data.phone || undefined,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Crear Cuenta
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            ¿Ya tienes cuenta?{' '}
            <Link 
              to="/login" 
              className="font-medium text-blue-600 hover:text-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            >
              Inicia sesión aquí
            </Link>
          </p>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {/* Server Error Alert - WCAG: role="alert" for screen readers */}
          {registerError && (
            <div 
              className="rounded-md bg-red-50 p-4 border border-red-200" 
              role="alert"
              aria-live="assertive"
            >
              <p className="text-sm text-red-800">
                Error al crear la cuenta. Verifica que el email no esté registrado.
              </p>
            </div>
          )}

          <div className="space-y-4">
            {/* Full Name Field */}
            <div>
              <label 
                htmlFor="full-name" 
                className="block text-sm font-medium text-gray-700 mb-1"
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
                  appearance-none block w-full px-3 py-2 border rounded-md
                  placeholder-gray-400 text-gray-900
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black
                  sm:text-sm
                  ${errors.full_name ? 'border-red-500 bg-red-50' : 'border-gray-300'}
                `}
                placeholder="Carolina López"
                {...register('full_name')}
              />
              {errors.full_name && (
                <p 
                  id="full-name-error" 
                  className="mt-1 text-sm text-red-600"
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
                className="block text-sm font-medium text-gray-700 mb-1"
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
                  appearance-none block w-full px-3 py-2 border rounded-md
                  placeholder-gray-400 text-gray-900
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black
                  sm:text-sm
                  ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'}
                `}
                placeholder="tu@email.com"
                {...register('email')}
              />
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

            {/* Phone Field (Optional) */}
            <div>
              <label 
                htmlFor="phone" 
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Teléfono / WhatsApp <span className="text-gray-500">(opcional)</span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={errors.phone ? 'true' : 'false'}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className={`
                  appearance-none block w-full px-3 py-2 border rounded-md
                  placeholder-gray-400 text-gray-900
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black
                  sm:text-sm
                  ${errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'}
                `}
                placeholder="+57 300 123 4567"
                {...register('phone')}
              />
              {errors.phone && (
                <p 
                  id="phone-error" 
                  className="mt-1 text-sm text-red-600"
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
                className="block text-sm font-medium text-gray-700 mb-1"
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
                    appearance-none block w-full px-3 py-2 pr-10 border rounded-md
                    placeholder-gray-400 text-gray-900
                    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black
                    sm:text-sm
                    ${errors.password ? 'border-red-500 bg-red-50' : 'border-gray-300'}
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
              
              {/* Password Strength Indicator */}
              {passwordValue && !errors.password && (
                <div className="mt-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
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
                    <span className="text-xs text-gray-600 min-w-[60px]">
                      {passwordStrength.label}
                    </span>
                  </div>
                </div>
              )}
              
              {errors.password ? (
                <p 
                  id="password-error" 
                  className="mt-1 text-sm text-red-600"
                  role="alert"
                >
                  {errors.password.message}
                </p>
              ) : (
                <p 
                  id="password-hint" 
                  className="mt-1 text-sm text-gray-500"
                >
                  Mínimo 6 caracteres. Usa mayúsculas, números y símbolos para mayor seguridad.
                </p>
              )}
            </div>
          </div>

          {/* Submit Button - UX Spec: Primary CTA prominent, black accent */}
          {/* US-07: Button disabled until form is valid */}
          <div>
            <button
              type="submit"
              disabled={!isValid || registerLoading}
              className="
                group relative w-full flex justify-center py-2 px-4
                border border-transparent text-sm font-medium rounded-md
                text-white bg-black hover:bg-gray-800
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-colors duration-150
              "
              aria-busy={registerLoading}
            >
              {registerLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
