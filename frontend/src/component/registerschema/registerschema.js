import { z } from "zod";

export const registerschema = z.object({
    name: z.string().min(3, "enter your name"),
    age: z.coerce.number().min(18, "enter a valid age"),
    email: z.string().email("enter a valid email"),
    phone: z.number(),                                     // ! optional data for mobile numberr
    password: z.string().min(4, "valid password")
})

