import { Plan } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";
import { stripe } from "./stripe";

/**
 * Salvar, atualizar ou deletar informações das assinaturas (subscripton) no banco de dados, sincronizando com Stripe.
 */
export async function manageSubscription(
  subscriptionId: string,
  customerId: string,
  createAction = false,
  deleteAction = false,
  type?: Plan,
) {
  const findUser = await prisma.user.findFirst({
    where: {
      stripeCustomerId: customerId,
    },
  });

  if (!findUser) {
    return Response.json(
      { error: "Falha ao realizar assinatura" },
      { status: 400 },
    );
  }

  const subscription = await stripe.subscriptions.retrieve(subscriptionId);

  const subscriptionData = {
    id: subscription.id,
    userId: findUser.id,
    status: subscription.status,
    priceId: subscription.items.data[0].price.id,
    plan: type ?? "BASIC",
  };

  if (subscriptionId && deleteAction) {
    await prisma.subscription.delete({
      where: { id: subscriptionId },
    });

    return;
  }

  if (createAction) {
    try {
      await prisma.subscription.create({
        data: subscriptionData,
      });
    } catch (error) {
      console.log("ERRO AO SALVAR NO BANCO A ASSINATURA");
      console.log(error);
    }
  } else {
    try {
      const findSubscription = await prisma.subscription.findFirst({
        where: { id: subscriptionId },
      });

      if (!findSubscription) return;

      await prisma.subscription.update({
        where: { id: findSubscription.id },
        data: {
          status: subscription.status,
          priceId: subscription.items.data[0].price.id,
        },
      });
    } catch (error) {
      console.log("FALHA AO ATUALIZAR ASSINATURA NO BANCO");
      console.log(error);
    }
  }
}
