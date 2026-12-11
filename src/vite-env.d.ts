/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FORMSPREE_ENDPOINT?: string;
  readonly VITE_CONTACT_FACEBOOK_URL?: string;
  readonly VITE_CONTACT_MESSENGER_URL?: string;
  readonly VITE_CONTACT_ZALO_URL?: string;
  readonly VITE_CONTACT_EMAIL?: string;
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
