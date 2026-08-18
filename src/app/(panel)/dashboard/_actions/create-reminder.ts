"use server";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import z from "zod";

const formSchema = z.object({
  description: z.string().min(1, "A descrição do lembrete é obrigatória"),
});

type FormSchema = z.infer<typeof formSchema>;

export async function createReminder(formData: FormSchema) {
  const schema = formSchema.safeParse(formData);
  const session = await auth();

  if (!session?.user?.id) {
    return { error: "Não foi possível criar o lembrete" };
  }

  if (!schema.success) {
    console.log(schema.error.issues);
    return {
      error: schema.error.issues[0].message,
    };
  }

  try {
    await prisma.reminder.create({
      data: { description: formData.description, userId: session?.user?.id },
    });

    revalidatePath("/dashboard");

    return { data: "Lembrete criado com sucesso!" };
  } catch (error) {
    return { error: "Não foi possível criar o lembrete" };
  }
}
