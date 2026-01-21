import { useMutation, useQuery } from "@tanstack/react-query";
import {
  KratosApiMutationKeys,
  KratosApiQueryKeys,
} from "@/apis/kratos/kratos.api";
import {
  createRegistrationFlow,
  getRegistrationFlow,
  submitRegistration,
  type SubmitRegistrationRequest,
} from "@/apis/kratos/registration.services";
import useReCaptcha from "@/features/reCaptcha/ReCaptcha.hook";

const useCreateRegistrationFlow = () => {
  const { generateReCaptchaToken } = useReCaptcha({
    siteKey: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
  });

  return useMutation({
    mutationKey: KratosApiMutationKeys.createRegistrationFlow(),
    mutationFn: async () => {
      const reCaptchaToken = await generateReCaptchaToken(
        "create_registration_flow",
      );
      return createRegistrationFlow(reCaptchaToken);
    },
  });
};

const useGetRegistrationFlow = (flowId?: string) => {
  return useQuery({
    queryKey: KratosApiQueryKeys.registrationFlow(flowId),
    queryFn: async () => {
      if (!flowId) {
        throw new Error("Flow ID is required to get registration flow");
      }
      return getRegistrationFlow(flowId);
    },
    enabled: !!flowId,
    retry: false,
  });
};

const useSubmitRegistration = (flowId: string) => {
  return useMutation({
    mutationKey: KratosApiMutationKeys.submitRegistration(flowId),
    mutationFn: async (request: Omit<SubmitRegistrationRequest, "flowId">) => {
      return submitRegistration({
        ...request,
        flowId,
      });
    },
  });
};

export {
  useCreateRegistrationFlow,
  useGetRegistrationFlow,
  useSubmitRegistration,
};
