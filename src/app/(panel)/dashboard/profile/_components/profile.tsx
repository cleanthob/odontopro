"use client";

import imgTest from "@/../public/foto1.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Prisma } from "@/generated/prisma/client";
import { cn } from "@/lib/utils";
import { formatPhone } from "@/utils/formatPhone";
import { ArrowRight } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller } from "react-hook-form";
import { toast } from "sonner";
import { updateProfile } from "../_actions/update-profile";
import { ProfileFormData, useProfileForm } from "./profile-form";
import { AvatarProfile } from "./profile-avatar";
type UserWithSubscription = Prisma.UserGetPayload<{
  include: { subscription: true };
}>;

interface ProfileContentProps {
  user: UserWithSubscription;
}

export function ProfileContent({ user }: ProfileContentProps) {
  const router = useRouter();
  const [selectedHours, setSelectedHours] = useState<string[]>(
    user.times || [],
  );
  const [dialogIsOpen, setDialogIsOpen] = useState(false);
  const { update } = useSession();

  const form = useProfileForm({
    name: user.name,
    address: user.address,
    phone: user.phone,
    status: user.status,
    timeZone: user.timeZone,
  });

  function generateTimeSlots(): string[] {
    const hours: string[] = [];

    for (let i = 8; i <= 24; i++) {
      for (let j = 0; j < 2; j++) {
        const hour = i.toString().padStart(2, "0");
        const minute = (j * 30).toString().padStart(2, "0");
        hours.push(`${hour}:${minute}`);
      }
    }

    return hours;
  }

  const hours = generateTimeSlots();

  function toggleHour(hour: string) {
    setSelectedHours((prev) => {
      return prev.includes(hour)
        ? prev.filter((h) => h !== hour)
        : [...prev, hour].sort();
    });
  }

  const timeZones = Intl.supportedValuesOf("timeZone").filter(
    (zone) =>
      zone.startsWith("America/Sao_Paulo") ||
      zone.startsWith("America/Fortaleza") ||
      zone.startsWith("America/Recife") ||
      zone.startsWith("America/Bahia") ||
      zone.startsWith("America/Belem") ||
      zone.startsWith("America/Cuiaba") ||
      zone.startsWith("America/Boa_Vista"),
  );

  async function onSubmit(values: ProfileFormData) {
    const response = await updateProfile({
      name: values.name,
      address: values.address,
      phone: values.phone,
      status: values.status == "active" ? true : false,
      timeZone: values.timeZone,
      times: selectedHours || [],
    });

    if (response.error) {
      toast.error(response.error);
      return;
    }

    toast.success(response.data);
  }

  async function handleLogout() {
    await signOut();
    await update();
    router.replace("/");
  }

  return (
    <div className="mx-auto">
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Meu perfil</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-center">
              <AvatarProfile avatarUrl={user.image} userId={user.id} />
            </div>

            <FieldGroup>
              <Controller
                control={form.control}
                name="name"
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel className="font-semibold" htmlFor="name">
                      Nome completo
                    </FieldLabel>

                    <Input
                      id="name"
                      placeholder="Digite o nome da clínica"
                      {...field}
                    />

                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />

              <Field>
                <FieldLabel className="font-semibold" htmlFor="address">
                  Endereço completo
                </FieldLabel>
                <Input
                  id="address"
                  placeholder="Digite o endereço da clínica"
                  {...form.register("address")}
                />
              </Field>

              <Controller
                control={form.control}
                name="phone"
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel className="font-semibold" htmlFor="phone">
                      Telefone
                    </FieldLabel>

                    <Input
                      id="phone"
                      placeholder="(64) 99912-3456"
                      value={field.value || ""}
                      onChange={(e) => {
                        field.onChange(formatPhone(e.target.value));
                      }}
                    />

                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="status"
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel className="font-semibold" htmlFor="status">
                      Status
                    </FieldLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value || "active"}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o status da clínica" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">
                          ATIVO (clínica aberta)
                        </SelectItem>
                        <SelectItem value="inactive">
                          INATIVO (clínica aberta)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                )}
              ></Controller>
              <div className="space-y-2">
                <Label className="font-semibold">
                  Configurar horários da clínica
                </Label>

                <Dialog open={dialogIsOpen} onOpenChange={setDialogIsOpen}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between"
                    >
                      Configurar horários da clínica
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </DialogTrigger>

                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Horários da clínica</DialogTitle>
                      <DialogDescription>
                        Selecione abaixo os horários de funcionamento da
                        clínica. Você pode configurar os horários de abertura e
                        fechamento para cada dia da semana, garantindo que os
                        pacientes saibam quando a clínica está disponível para
                        atendimentos.
                      </DialogDescription>
                    </DialogHeader>
                    <section className="py-4">
                      <p className="text-sm text-muted-foreground mb-2">
                        Clique nos horários abaixo para marcar ou desmarcar:
                      </p>

                      <div className="grid grid-cols-5 gap-2">
                        {hours.map((hour) => (
                          <Button
                            key={hour}
                            variant="outline"
                            className={cn(
                              "h-10",
                              selectedHours.includes(hour) &&
                                "border-2 border-emerald-500 text-primary",
                            )}
                            onClick={() => toggleHour(hour)}
                          >
                            {hour}
                          </Button>
                        ))}
                      </div>
                    </section>

                    <Button
                      className="w-full"
                      onClick={() => {
                        setDialogIsOpen(false);
                      }}
                    >
                      Salvar horários
                    </Button>
                  </DialogContent>
                </Dialog>

                <Controller
                  control={form.control}
                  name="timeZone"
                  render={({ field, fieldState }) => (
                    <Field>
                      <FieldLabel className="font-semibold" htmlFor="status">
                        Selecione o fuso horário
                      </FieldLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o fuso horário" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeZones.map((zone) => (
                            <SelectItem key={zone} value={zone}>
                              {zone}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      {form.formState.errors.timeZone && (
                        <FieldError>
                          {form.formState.errors.timeZone?.message}
                        </FieldError>
                      )}
                    </Field>
                  )}
                ></Controller>

                <Button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-400"
                >
                  Salvar alterações
                </Button>
              </div>
            </FieldGroup>
          </CardContent>
        </Card>
      </form>

      <section className="mt-4">
        <Button variant="destructive" onClick={handleLogout}>
          Sair da conta
        </Button>
      </section>
    </div>
  );
}
