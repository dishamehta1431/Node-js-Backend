import { z } from "zod";

const employeeSchema = z.object({
  name: z.string().min(2,"name must be at leaste 2 character").trim(),
  empID: z.string().trim(),
  email: z.string().email("please enter a valid email adress").trim(),
  salary: z.number().min(1000, "salary must be greater than 1000"),
  designation: z
    .enum(["HR", "Manager", "Developer", "Designer", "Employee"])
    .default("Employee"),
  phoneNumber: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone number must be exactly 10 digits"),

  isActive: z.boolean().default(true),
});

export default employeeSchema;
