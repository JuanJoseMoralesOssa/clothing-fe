import { z } from 'zod';

/**
 * Login Form Schema
 * Based on UX Design Specification - Simple validation for login
 */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('Por favor ingresa un email válido'),
  password: z
    .string()
    .min(1, 'La contraseña es requerida'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Register Form Schema
 * Based on UX Design Specification - Minimal required fields
 * Following the principle: "Campos mínimos necesarios" to reduce friction
 */
export const registerSchema = z.object({
  full_name: z
    .string()
    .min(1, 'El nombre completo es requerido')
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  email: z
    .string()
    .min(1, 'El email es requerido')
    .email('Por favor ingresa un email válido'),
  password: z
    .string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .max(100, 'La contraseña no puede exceder 100 caracteres'),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^\+?[0-9]{7,15}$/.test(val), {
      message: 'Ingresa un número de teléfono válido (solo números, 7-15 dígitos)',
    }),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
