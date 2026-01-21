import { useState, useEffect, useCallback } from "react";
import { useForm } from "@tanstack/react-form";
import { useTranslation } from "react-i18next";
import z from "zod";
import { notify } from "@/features/Notification/Notification.component";
import { Route } from "@/routes/signup";
import {
  useCreateRegistrationFlow,
  useGetRegistrationFlow,
} from "@/apis/kratos/registration.hooks";
import { RegistrationFlowError } from "@/apis/kratos/registration.services";

interface RegistrationData {
  email: string;
  password: string;
  confirmPassword: string;
  consentGiven: boolean;
}

export const defaultRegistrationData: RegistrationData = {
  email: "",
  password: "",
  confirmPassword: "",
  consentGiven: false,
};

const schema = (t: (key: string) => string) =>
  z
    .object({
      email: z.email(t("validation.invalidEmail")),
      password: z
        .string()
        .trim()
        .min(8, t("validation.passwordLength"))
        .regex(/[a-z]/, t("validation.passwordLowercase"))
        .regex(/[A-Z]/, t("validation.passwordUppercase"))
        .regex(/[0-9]/, t("validation.passwordDigit"))
        .regex(/[^A-Za-z0-9]/, t("validation.passwordSymbol")),
      confirmPassword: z.string().trim().min(8, t("validation.passwordLength")),
      consentGiven: z.boolean().refine((val) => val === true, {
        message: t("validation.consentRequired"),
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("validation.passwordsMismatch"),
      path: ["confirmPassword"],
    });

const useRegistrationForm = () => {
  const { t } = useTranslation(["translation", "user-management"]);

  const [isTouched, setIsTouched] = useState(false);

  const { flow } = Route.useSearch();
  const navigate = Route.useNavigate();

  const createRegistrationFlow = useCreateRegistrationFlow();
  const getRegistrationFlow = useGetRegistrationFlow(flow);

  const ensureRegistrationFlow = useCallback(async () => {
    if (!flow) {
      const flowData = await createRegistrationFlow.mutateAsync();

      navigate({ search: (prev) => ({ ...prev, flow: flowData.id }) });
      return;
    }

    if (getRegistrationFlow.isLoading) {
      return;
    }

    const error = getRegistrationFlow.error;
    if (!error) {
      return;
    }

    if (error instanceof RegistrationFlowError) {
      if (error.isFlowExpired()) {
        navigate({ search: (prev) => ({ ...prev, flow: undefined }) });
        return;
      }
      if (error.isAlreadySignedIn()) {
        navigate({ to: "/" });
        return;
      }
    }
    throw error;
  }, [
    flow,
    navigate,
    createRegistrationFlow,
    getRegistrationFlow.isLoading,
    getRegistrationFlow.error,
  ]);

  useEffect(() => {
    if (!isTouched) {
      return;
    }
    ensureRegistrationFlow().catch((error) =>
      notify({
        type: "error",
        message: t("translation:errors.unknownError"),
        closable: true,
        tracing: { error },
      }),
    );
  }, [isTouched, ensureRegistrationFlow]);

  const form = useForm({
    defaultValues: defaultRegistrationData,
    validators: {
      onChange: schema((key) => t(`user-management:${key}`)),
    },
    listeners: {
      onChange: () => {
        setIsTouched(true);
      },
    },
    onSubmit: async (data) => {
      await new Promise((resolve) => setTimeout(resolve, 5000));

      notify({
        type: "success",
        message: "Successfully submitted registration form!",
        closable: true,
      });

      console.log("Registration Data Submitted:", data);
    },
  });

  return {
    form: form,
    isCreatingFlow:
      createRegistrationFlow.isPending ||
      getRegistrationFlow.isPending ||
      false,
  };
};

export default useRegistrationForm;
