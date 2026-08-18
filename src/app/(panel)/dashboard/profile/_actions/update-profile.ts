"use server";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(1, { message: "O nome é obrigatório" }),
  address: z.string().optional(),
  phone: z.string().optional(),
  status: z.boolean(),
  timeZone: z.string(),
  times: z.array(z.string()),
});

type FormSchema = z.infer<typeof formSchema>;

export async function updateProfile(formData: FormSchema) {
  console.log("SERVER RECEBEU:", formData);

  const session = await auth();

  if (!session?.user.id) {
    return { error: "Usuário não encontrado" };
  }

  const schema = formSchema.safeParse(formData);

  if (!schema.success) {
    return { error: "Preencha todos os campos" };
  }

  const data = schema.data;

  console.log("ANTES DO PRISMA:", data.status);

  try {
    const updatedUser = await prisma.user.update({
      where: {
        id: session?.user?.id,
      },
      data: {
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        status: formData.status,
        timeZone: formData.timeZone,
        times: formData.times || [],
      },
      select: { id: true, status: true },
    });

    console.log("DEPOIS DO PRISMA:", updatedUser);
    revalidatePath("/dashboard/profile");

    return { data: "Clínica atualizada com sucesso!" };
  } catch (error) {
    console.log(error);
    return { error: "Ocorreu um erro ao atualizar o perfil" };
  }
}
