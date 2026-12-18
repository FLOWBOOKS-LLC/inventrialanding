export type ComplianceAssessmentPayload = {
  organisation: Record<string, string>;
  contact: Record<string, string>;
  dataVolume: Record<string, string>;
  systems: Record<string, string>;
  registrationStatus: string;
  existingControls: string[];
  requestedServices: string[];
  requestedOther: string;
  budget: Record<string, string>;
  declaration: Record<string, string>;
};

/** Empty = same-origin `/api/assessments` (Vite → flowbooks_api). */
function assessmentApiBase() {
  const fromEnv = import.meta.env.VITE_ASSESSMENT_API_URL as string | undefined;
  if (fromEnv != null && String(fromEnv).trim() !== "") {
    return String(fromEnv).trim().replace(/\/$/, "");
  }
  return "";
}

export async function submitComplianceAssessment(payload: ComplianceAssessmentPayload) {
  const resp = await fetch(`${assessmentApiBase()}/api/assessments/compliance`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !data?.ok) {
    throw new Error(data?.message || "Failed to submit assessment.");
  }

  return data as { ok: true; notified: string; clientEmail: string };
}
