"use server";

import { Subscription } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { Session } from "next-auth";
import { getPlan } from "./get-plans";
import { PLANS } from "../plans";
import { checkSubscriptionExpired } from "./check-subscription-expired";
import { ResulPermissionProp } from "./can-permission";

export async function canCreateService(
  subscription: Subscription | null,
  session: Session,
): Promise<ResulPermissionProp> {
  try {
    const serviceCount = await prisma.service.count({
      where: { userId: session?.user?.id, status: true },
    });

    if (subscription && subscription.status === "active") {
      const plan = subscription.plan;
      const planLimits = await getPlan(plan);

      console.log("LIMITES DO SEU PLANO", planLimits);

      return {
        hasPermission:
          planLimits.maxServices === null ||
          serviceCount <= planLimits.maxServices,
        planId: subscription.plan,
        expired: false,
        plan: PLANS[subscription.plan],
      };
    }

    const checkUserLimit = await checkSubscriptionExpired(session);

    return checkUserLimit;
  } catch (error) {
    console.log(error);
    return {
      hasPermission: false,
      planId: "EXPIRED",
      expired: false,
      plan: null,
    };
  }
}
