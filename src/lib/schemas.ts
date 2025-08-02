
import { z } from "zod";

export const SignUpSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  streetAddress: z.string().min(5, { message: "Please enter a valid street address." }),
  city: z.string().min(2, { message: "Please enter a valid city." }),
  state: z.string().min(2, { message: "Please select a state." }),
  zipCode: z.string().regex(/^\d{5}$/, { message: "Please enter a valid 5-digit zip code." }),
  ssn: z.string().regex(/^\d{3}-\d{2}-\d{4}$/, { message: "Please enter a valid SSN (XXX-XX-XXXX)." }),
  school: z.string().min(3, { message: "Please enter your school name." }),
  sport: z.string().min(2, { message: "Please enter your sport." }),
  position: z.string().optional(),
  year: z.string().min(1, { message: "Please select your academic year." }),
  nilCompensation: z.coerce.number({ invalid_type_error: "NIL compensation is required." }).positive({ message: "Compensation must be a positive number." }),
  email: z.string().email({ message: "Please enter a valid email." }).refine(email => email.endsWith('.edu'), {
    message: "Please use a school-issued .edu email address.",
  }),
  phone: z.string().regex(/^\(?(\d{3})\)?[- ]?(\d{3})[- ]?(\d{4})$/, { message: "Please enter a valid phone number." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters long." }),
  confirmPassword: z.string(),
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: "You must agree to the Terms & Conditions to continue.",
  }),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export type SignUpInput = z.infer<typeof SignUpSchema>;

export const LoginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export type LoginInput = z.infer<typeof LoginSchema>;
