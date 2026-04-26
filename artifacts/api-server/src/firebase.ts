import { initializeApp, cert, getApps, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

function loadCredentials() {
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!json) {
    throw new Error(
      "FIREBASE_SERVICE_ACCOUNT_JSON env var must be set with the contents of your Firebase service account key (download from Firebase Console > Project Settings > Service Accounts > Generate New Private Key).",
    );
  }
  try {
    return JSON.parse(json);
  } catch (e) {
    throw new Error(
      "FIREBASE_SERVICE_ACCOUNT_JSON is not valid JSON. Paste the entire JSON contents of the service account key file.",
    );
  }
}

let app: App;
if (getApps().length === 0) {
  app = initializeApp({ credential: cert(loadCredentials()) });
} else {
  app = getApps()[0]!;
}

export const firestore: Firestore = getFirestore(app);
