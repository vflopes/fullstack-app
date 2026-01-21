import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import useRegistrationForm from "@/features/UserRegistration/RegistrationForm.form";
import { Input } from "@/components/ui/input";
import ReCaptchaNotice from "@/features/reCaptcha/ReCaptchaNotice";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import PasswordInput from "@/components/custom/password-input";
import { Spinner } from "@/components/ui/spinner";
import PrivacyPolicyAndTermsOfService from "../Consent/PrivacyPolicyAndTermsOfService.component";

const RegistrationForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);

  const { t } = useTranslation(["user-management"]);

  const { form, isCreatingFlow } = useRegistrationForm();

  return (
    <Card className="py-6 px-4">
      <CardHeader>
        <CardTitle>{t("signup.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          id="registration-form"
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <form.Subscribe
            selector={(state) => [state.isSubmitting]}
            children={([isSubmitting]) => (
              <fieldset disabled={isSubmitting}>
                <FieldGroup>
                  <div className="flex flex-col gap-6">
                    <form.Field
                      name="email"
                      children={(field) => {
                        const invalid =
                          field.state.meta.isTouched &&
                          !field.state.meta.isValid;
                        return (
                          <Field data-invalid={invalid}>
                            <FieldLabel htmlFor="email">
                              {t("form.email")}
                            </FieldLabel>
                            <Input
                              id={field.name}
                              name={field.name}
                              type="email"
                              placeholder={t("form.emailPlaceholder")}
                              value={field.state.value}
                              onBlur={field.handleBlur}
                              onChange={(e) =>
                                field.handleChange(e.target.value)
                              }
                              autoComplete="username"
                              aria-invalid={invalid}
                            />
                            {invalid && (
                              <FieldError errors={field.state.meta.errors} />
                            )}
                          </Field>
                        );
                      }}
                    />
                    <form.Field
                      name="password"
                      children={(field) => {
                        const invalid =
                          field.state.meta.isTouched &&
                          !field.state.meta.isValid;
                        return (
                          <PasswordInput
                            showPassword={showPassword}
                            invalid={invalid}
                            name="password"
                            label={t("form.password")}
                            placeholder={t("form.passwordPlaceholder")}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(e) => field.handleChange(e.target.value)}
                            onToggleShowPassword={() =>
                              setShowPassword(!showPassword)
                            }
                            autoComplete="current-password"
                            errors={field.state.meta.errors}
                          />
                        );
                      }}
                    />
                    <form.Field
                      name="confirmPassword"
                      children={(field) => {
                        const invalid =
                          field.state.meta.isTouched &&
                          !field.state.meta.isValid;
                        return (
                          <PasswordInput
                            showPassword={showPassword}
                            invalid={invalid}
                            name="confirmPassword"
                            label={t("form.confirmPassword")}
                            placeholder={t("form.confirmPasswordPlaceholder")}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(e) => field.handleChange(e.target.value)}
                            onToggleShowPassword={() =>
                              setShowPassword(!showPassword)
                            }
                            autoComplete="off"
                            errors={field.state.meta.errors}
                          />
                        );
                      }}
                    />
                    <form.Field
                      name="consentGiven"
                      children={(field) => {
                        const invalid =
                          field.state.meta.isTouched &&
                          !field.state.meta.isValid;
                        return (
                          <Field data-invalid={invalid}>
                            <PrivacyPolicyAndTermsOfService
                              onConsentChange={field.handleChange}
                            />
                            {invalid && (
                              <FieldError errors={field.state.meta.errors} />
                            )}
                          </Field>
                        );
                      }}
                    />
                  </div>
                </FieldGroup>
              </fieldset>
            )}
          />
        </form>
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit, isSubmitting]) => (
            <Field orientation="horizontal">
              <Button
                type="submit"
                form="registration-form"
                className="w-full"
                disabled={!canSubmit && !isCreatingFlow}
              >
                {isSubmitting ? (
                  <>
                    <Spinner /> {t("form.submittingRegistration")}
                  </>
                ) : (
                  t("form.submitRegistration")
                )}
              </Button>
            </Field>
          )}
        />
        <ReCaptchaNotice />
      </CardFooter>
    </Card>
  );
};

export default RegistrationForm;
