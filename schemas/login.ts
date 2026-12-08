/*
 * Author: Yassine Ouzzi (000987422)
 * Date: December 8, 2026
 * Description:
 * This file describes a valid login.
 * Inputs: the email and password typed into the login form.
 * Processing: Zod checks the email format and the password length.
 * The same schema is used for both logging in and signing up.
 * Output: the schema and the LoginInput type made from it.
 */

import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(6, "Password needs at least 6 characters."),
});

export type LoginInput = z.infer<typeof loginSchema>;
