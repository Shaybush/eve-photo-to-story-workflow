export type SocialProvider = {
  src: string;
  alt: string;
};

export const SOCIAL_LOGIN_PROVIDERS = [
  { src: '/images/google.svg', alt: 'Google' },
] satisfies SocialProvider[];
