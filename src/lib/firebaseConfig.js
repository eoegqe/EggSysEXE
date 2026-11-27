/**
 * Firebase web config + VAPID key for Cloud Messaging (web push).
 *
 * Get these from the Firebase Console:
 *  1. Project settings → Your apps → Web app → SDK setup and configuration (the `firebaseConfig` object).
 *  2. Project settings → Cloud Messaging → Web configuration → Web Push certificates → generate a key pair
 *     and copy the public key into `fcmVapidKey`.
 *
 * Leave the values empty and the notification module will gracefully fall back to the
 * native browser Notification API (so in-app notifications still work without push).
 */
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};

// Public VAPID key string (the private key stays in the Firebase Console).
export const fcmVapidKey = "";

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.messagingSenderId && fcmVapidKey
);