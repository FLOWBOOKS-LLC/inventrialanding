/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public Calendly event URL, e.g. https://calendly.com/your-org/30min */
  readonly VITE_CALENDLY_URL?: string;
  /** Optional absolute FlowBooks API origin for assessments. Empty uses the Vite proxy. */
  readonly VITE_ASSESSMENT_API_URL?: string;
  /** FlowBooks Connect (KYC) app, e.g. http://localhost:5174 */
  readonly VITE_KYC_URL?: string;
}

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.svg" {
  const src: string;
  export default src;
}

