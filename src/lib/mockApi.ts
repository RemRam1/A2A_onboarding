import { sleep } from "./utils";

export interface SignupPayload {
  email: string;
  password: string;
  name: string;
  company: string;
}

export interface ProfilePayload {
  email: string;
  name: string;
  company: string;
  website?: string;
  industry: string;
  companySize: string;
  country?: string;
  description: string;
  offeringSummary: string;
  offeringTags: string[];
  offeringItems: { title: string; description?: string }[];
  needSummary: string;
  needTags: string[];
  needItems: { title: string; description?: string }[];
}

export async function mockSignup(payload: SignupPayload) {
  await sleep(700);
  // eslint-disable-next-line no-console
  console.log("[mock signup]", payload);
  return { user_id: crypto.randomUUID() };
}

export async function mockSubmitProfile(payload: ProfilePayload) {
  await sleep(900);
  // eslint-disable-next-line no-console
  console.log("[mock submit profile]", payload);
  try {
    localStorage.setItem("rezollo_demo_profile", JSON.stringify(payload));
  } catch {
    /* ignore */
  }
  return { ok: true };
}
