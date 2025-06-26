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
  position: z.string().min(2, { message: "Please enter your position." }),
  year: z.string({ required_error: "Please select your academic year." }),
  nilCompensation: z.coerce.number({ required_error: "NIL compensation is required." }).positive({ message: "Compensation must be a positive number." }),
  email: z.string().email({ message: "Please enter a valid email." }).refine(email => email.endsWith('.edu'), {
    message: "Please use a school-issued .edu email address.",
  }),
  phone: z.string().regex(/^\(?(\d{3})\)?[- ]?(\d{3})[- ]?(\d{4})$/, { message: "Please enter a valid phone number." }),
});

export type SignUpInput = z.infer<typeof SignUpSchema>;
