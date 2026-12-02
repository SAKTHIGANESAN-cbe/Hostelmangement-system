import { z } from "zod";

export const registerschema = z.object({
    name: z.string().min(1, "enter your name"),
    age: z.coerce.number().min(1, "enter a valid age"),
    email: z.string().email("enter a valid email"),
    phone: z.string().optional(),                                     // ! optional data for mobile numberr
    password: z.string().min(4, "valid password")
})

