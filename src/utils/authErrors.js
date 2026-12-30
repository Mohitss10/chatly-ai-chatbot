const ERROR_MESSAGES = {
  'auth/invalid-credential': 'Incorrect email or password. Please try again.',
  'auth/wrong-password': 'Incorrect email or password. Please try again.',
  'auth/user-not-found': 'No account was found with this email address.',
  'auth/email-already-in-use':
    'An account with this email already exists. Try signing in instead.',
  'auth/weak-password': 'Password is too weak. Use at least 8 characters.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/too-many-requests':
    'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed':
    'Network error. Check your internet connection and try again.',
  'auth/popup-closed-by-user': 'Sign-in popup was closed before finishing.',
  'auth/cancelled-popup-request': 'Sign-in popup was cancelled.',
  'auth/popup-blocked':
    'Sign-in popup was blocked by your browser. Please allow popups for this site.',
  'auth/unauthorized-domain':
    'This domain is not authorized in Firebase Authentication settings.',
  'auth/operation-not-allowed':
    'This sign-in method is not enabled in your Firebase project.',
  'auth/missing-config':
    'Firebase configuration is missing. Add the VITE_FIREBASE_* variables to your .env file and restart the dev server.',
};

export function getAuthErrorMessage(error) {
  if (!error) {
    return 'Something went wrong. Please try again.';
  }

  const code = error.code;
  if (code && ERROR_MESSAGES[code]) {
    return ERROR_MESSAGES[code];
  }

  return error.message || 'Authentication failed. Please try again.';
}
