import axios from "axios";

const KratosApiClient = axios.create({
  baseURL: import.meta.env.VITE_KRATOS_BASE_URL,
  withCredentials: true,
  responseType: "json",
  maxRedirects: 0,
  headers: {
    "Content-Type": "application/json",
  },
});

const KratosApiQueryKeys = {
  registrationFlow: (flowId?: string) => [
    "kratos",
    "registrationFlow",
    flowId ?? "none",
  ],
};

const KratosApiMutationKeys = {
  createRegistrationFlow: () => ["kratos", "createRegistrationFlow"],
  submitRegistration: (flowId: string) => [
    "kratos",
    "submitRegistration",
    flowId,
  ],
};

export default KratosApiClient;

export { KratosApiQueryKeys, KratosApiMutationKeys };
