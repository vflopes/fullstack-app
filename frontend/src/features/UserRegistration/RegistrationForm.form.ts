import { useForm } from "@tanstack/react-form";
import { useTranslation } from "react-i18next";
import useReCaptcha from "@/features/reCaptcha/useReCaptcha.hook";
import z from "zod";
import { notify } from "@/features/Notification/Notification.component";

const ReCaptchaAction = "user_registration";

interface RegistrationData {
  email: string;
  password: string;
  confirmPassword: string;
}

export const defaultRegistrationData: RegistrationData = {
  email: "",
  password: "",
  confirmPassword: "",
};

const schema = (t: ReturnType<typeof useTranslation>["t"]) =>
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
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("validation.passwordsMismatch"),
      path: ["confirmPassword"],
    });

const useRegistrationForm = () => {
  const { t } = useTranslation(["user-management"]);

  const { generateReCaptchaToken } = useReCaptcha({
    siteKey: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
  });

  return useForm({
    defaultValues: defaultRegistrationData,
    validators: {
      onChange: schema(t),
    },
    onSubmit: async (data) => {
      await new Promise((resolve) => setTimeout(resolve, 5000));

      notify({
        type: "error",
        message: "Successfully submitted registration form!",
        closable: true,
      });

      await generateReCaptchaToken(ReCaptchaAction);

      console.log("Registration Data Submitted:", data);
    },
  });
};

export default useRegistrationForm;
