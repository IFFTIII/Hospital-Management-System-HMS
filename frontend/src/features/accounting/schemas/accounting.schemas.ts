import { z } from "zod";

export const accountSchema = z.object({
  code: z.string().trim().min(1, "Account code is required"),
  name: z.string().trim().min(2, "Account name is required"),
  account_type: z.enum(["asset", "liability", "equity", "income", "expense"]),
  parent_id: z.string().nullable().optional(),
  description: z.string().optional(),
  is_active: z.boolean().default(true),
});

export const journalLineSchema = z.object({
  account_id: z.string().min(1, "Select an account"),
  description: z.string().optional(),
  debit: z.coerce.number().min(0),
  credit: z.coerce.number().min(0),
}).refine((line) => !(line.debit > 0 && line.credit > 0), {
  message: "A line cannot contain both debit and credit",
});

export const journalSchema = z.object({
  entry_date: z.string().min(1, "Entry date is required"),
  description: z.string().trim().min(3, "Description is required"),
  reference: z.string().optional(),
  lines: z.array(journalLineSchema).min(2, "At least two journal lines are required"),
}).refine((value) => {
  const debit = value.lines.reduce((sum, line) => sum + line.debit, 0);
  const credit = value.lines.reduce((sum, line) => sum + line.credit, 0);
  return debit > 0 && Math.abs(debit - credit) < 0.005;
}, { message: "Total debit and credit must be equal", path: ["lines"] });
