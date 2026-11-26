import { z } from 'zod';
import { emailSchema } from './email';
import { fullNameSchema } from './full-name';
import { passwordSchema } from './password';

const adultMessage = 'É preciso declarar que você tem 18 anos ou mais.';

// Campos fora desta lista são descartados: o cadastro não recebe CPF (D21).
export const signUpSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  password: passwordSchema,
  hasDeclaredAdulthood: z.literal(true, adultMessage),
});

export type SignUp = z.infer<typeof signUpSchema>;
