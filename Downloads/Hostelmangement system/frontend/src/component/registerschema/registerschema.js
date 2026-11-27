import z from "zod";

export const registerschema = z.object({
    email : z.string().email("enter a valid email "),
    phone : z.coerce.number(),
    password : z.string().min(4,"vlaid passeord")




})

