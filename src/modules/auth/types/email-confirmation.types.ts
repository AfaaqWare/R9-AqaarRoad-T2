export interface EmailconfirmationPayload {
  email: string;
  token: string;
}

export interface EmailconfirmationResponse {
  message: string;
}

export interface ResendemailconfirmationPayload {
  email: string;
}

export interface ResendemailconfirmationResponse {
  type: string;
  title: string;
  status: number;
  traceId: string;
  correlationId: string;
  code: string;
  message: string;
}
export interface EmailconfirmationError {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance: string;
  traceId: string;
  correlationId: string;
  code: string;
}
