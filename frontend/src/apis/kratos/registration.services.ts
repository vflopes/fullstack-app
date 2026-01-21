import KratosApiClient from "@/apis/kratos/kratos.api";
import axios from "axios";

type RegistrationErrorId =
  | "session_already_available"
  | "security_csrf_violation"
  | "security_identity_mismatch"
  | "self_service_flow_expired";

class RegistrationFlowError extends Error {
  public readonly id: RegistrationErrorId | undefined;
  constructor(message: string, id?: RegistrationErrorId) {
    super(message);
    this.name = "RegistrationFlowError";
    this.id = id;
  }

  public isFlowExpired(): boolean {
    return this.id === "self_service_flow_expired";
  }

  public isAlreadySignedIn(): boolean {
    return this.id === "session_already_available";
  }
}

interface RegistrationFlowErrorResponse {
  error: {
    id?: RegistrationErrorId;
    message: string;
  };
}

const isRegistrationError = (
  data: unknown,
): data is RegistrationFlowErrorResponse =>
  typeof data === "object" &&
  data !== null &&
  "error" in data &&
  typeof (data as any).error === "object" &&
  typeof (data as any).error?.message === "string";

const throwRegistrationError = (error: unknown): void => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as RegistrationFlowErrorResponse;
    if (isRegistrationError(data)) {
      throw new RegistrationFlowError(data.error.message, data.error.id);
    }
  }
};

interface CreateRegistrationFlowResponse {
  id: string;
  type: string;
}

const createRegistrationFlow = async (reCaptchaToken: string) => {
  try {
    const { data } = await KratosApiClient.get<CreateRegistrationFlowResponse>(
      `/signup/browser`,
      {
        headers: {
          "X-ReCaptcha-Token": reCaptchaToken,
        },
      },
    );

    return data;
  } catch (error) {
    throwRegistrationError(error);
    throw error;
  }
};

interface GetRegistrationFlowResponse {
  id: string;
  type: string;
  state: "choose_method" | "sent_email" | "passed_challenge";
}

const getRegistrationFlow = async (flowId: string) => {
  try {
    const { data } = await KratosApiClient.get<GetRegistrationFlowResponse>(
      `/signup/flows`,
      {
        params: { id: flowId },
      },
    );

    return data;
  } catch (error) {
    throwRegistrationError(error);
    throw error;
  }
};

export interface SubmitRegistrationRequest {
  flowId: string;
  email: string;
  password: string;
  consentGiven: boolean;
}

interface SubmitRegistrationResponse {
  id: string;
  type: string;
  state: "choose_method" | "sent_email" | "passed_challenge";
}

const submitRegistration = async ({
  flowId,
  email,
  password,
  consentGiven,
}: SubmitRegistrationRequest) => {
  try {
    const { data } = await KratosApiClient.post<SubmitRegistrationResponse>(
      `/signup`,
      {
        method: "password",
        password,
        traits: {
          email,
        },
        transient_payload: {
          consent_given: consentGiven,
        },
      },
      {
        params: { flow: flowId },
      },
    );

    return data;
  } catch (error) {
    throwRegistrationError(error);
    throw error;
  }
};

export {
  createRegistrationFlow,
  getRegistrationFlow,
  submitRegistration,
  RegistrationFlowError,
};
