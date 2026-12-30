export const prerender = false
import { defineAction } from "astro:actions";
import { z } from 'astro/zod';
import { neon } from '@neondatabase/serverless';


export const sql = neon(import.meta.env.DATABASE_URL);


export const server = {
    register: defineAction({
        accept: 'form',
        input: z.object({
            yourFamilyName: z.string({message:"Please add your family name"}).max(50),
            emailAddress: z.email().max(50),
            whereDidWeFirstMeet: z.string({message:"For security please say where we first met"}).max(100),
        }),

        handler: async (formData) => {

            const yourFamilyName: string = formData.yourFamilyName
            const emailAddress: string = formData.emailAddress
            const whereDidWeFirstMeet: string = formData.whereDidWeFirstMeet

            try {

                await sql`INSERT INTO address_book(family_name,email_address,where_first_met) values ($(yourFamilyName),$(emailAddress),$(whereDidWeFirstMeet))`;

                // TODO remove the above but add logging
                // TODO send email confirming registration
            } catch (error: any) {
                return {"error": {"type":"ServerError", "issues":[{"message": error.message}]}};
            }

            return {"familyName": "stirzaker"};
        }

})}