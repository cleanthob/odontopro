import { canPermission } from "@/utils/permissions/can-permission";
import { getAllServices } from "../_data-access/get-all-services";
import { ServicesList } from "./services-list";
import { LabelSubscription } from "@/components/ui/label-subscription";

interface ServicesContentProps {
  userId: string;
}

// const delay = (ms: number): Promise<void> => {
//   return new Promise((resolve) => {
//     setTimeout(resolve, ms);
//   });
// };

export async function ServicesContent({ userId }: ServicesContentProps) {
  // await delay(5000);
  const services = await getAllServices({ userId });
  const permissions = await canPermission({ type: "service" });

  return (
    <>
      {permissions.planId === "TRIAL" && (
        <div>
          <h3>Você está no plano de testes!</h3>
        </div>
      )}

      {!permissions.hasPermission && (
        <LabelSubscription expired={permissions.expired} />
      )}
      <ServicesList services={services.data || []} permission={permissions} />
    </>
  );
}
