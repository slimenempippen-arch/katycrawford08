export const creator = {
  name: "Nurse Katy",
  handle: "@katy.crawford08",
  contentUrl: "https://www.fanvue.com/katy.crawford08",
};

export const creatorImages = {
  profile: `${import.meta.env.BASE_URL}images/creator-profile.png`,
  cta: `${import.meta.env.BASE_URL}images/creator-cta.png`,
};

export const AGE_CONFIRMATION_KEY = "creator-age-confirmed-until";
export const AGE_CONFIRMATION_DURATION = 7 * 24 * 60 * 60 * 1000;
export const AGE_MODAL_DELAY = 150;

export function hasAgeConfirmation(value: string | null, now: number): boolean {
  if (!value) return false;
  const expires = Number(value);
  return Number.isFinite(expires) && expires > now;
}