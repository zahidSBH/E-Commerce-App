import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  GoogleAuthProvider,
  signInWithCredential,
} from "firebase/auth";
import { GoogleSignin, statusCodes } from "@react-native-google-signin/google-signin";
import { auth } from "@/config/firebase";
import {
  validateSignUpPayload,
  validateLoginPayload,
} from "@/utils/authPayloadValidators";
import { fetchUserProfile, createUserProfile } from "@/services/userService";
import {
  registerForPushNotifications,
  setupAndroidChannel,
} from "@/services/notificationService";

const DEFAULT_STATE = {
  loading: false,
  error: null,
};

const resolveFirebaseError = (code = "") => {
  switch (code) {
    case "auth/email-already-in-use":
      return "This email is already registered.";
    case "auth/invalid-email":
      return "Invalid email address.";
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/wrong-password":
      return "Incorrect password. Please try again.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    case "auth/network-request-failed":
      return "Network error. Check your connection.";
    default:
      return "Something went wrong. Please try again.";
  }
};

const useAuth = () => {
  const [loading, setLoading] = useState(DEFAULT_STATE.loading);
  const [error, setError] = useState(DEFAULT_STATE.error);

  const clearError = () => setError(null);

  const _registerPushToken = async (uid) => {
    try {
      await setupAndroidChannel();
      await registerForPushNotifications(uid);
    } catch (err) {
      console.warn("useAuth: Push token registration failed:", err);
    }
  };

  const signInWithGoogle = async () => {
    setError(null);
    setLoading(true);
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      const idToken = userInfo?.data?.idToken;

      if (!idToken) {
        throw new Error("Google sign-in failed: missing ID token.");
      }

      const credential = GoogleAuthProvider.credential(idToken);
      const userCredential = await signInWithCredential(auth, credential);

      const { user } = userCredential;
      const { data: profile, error: profileErr } = await createUserProfile({
        uid: user.uid,
        fullName: user.displayName || "Google User",
        email: user.email,
      });

      if (profileErr) throw new Error(profileErr);
      if (profile?.isDisabled) {
        await signOut(auth);
        throw new Error("Your account has been disabled.");
      }

      await _registerPushToken(user.uid);
    } catch (err) {
      if (err.code === statusCodes.SIGN_IN_CANCELLED) {
        
      } else if (err.code === statusCodes.IN_PROGRESS) {
        setError("Sign-in already in progress.");
      } else if (err.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        setError("Google Play Services not available on this device.");
      } else {
        console.error("Google sign-in error:", err);
        const message = resolveFirebaseError(err.code) || err.message;
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const signUp = async ({ fullName = "", email = "", password = "" } = {}) => {
    const validationError = validateSignUpPayload({ fullName, email, password });
    if (validationError) {
      setError(validationError);
      return { user: null, error: validationError };
    }
    setLoading(true);
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      await updateProfile(userCredential.user, {
        displayName: fullName.trim(),
      });
      await _registerPushToken(userCredential.user.uid);
      return { user: userCredential.user, error: null };
    } catch (err) {
      const message = resolveFirebaseError(err.code);
      setError(message);
      return { user: null, error: message };
    } finally {
      setLoading(false);
    }
  };

  const login = async ({ email = "", password = "" } = {}) => {
    const validationError = validateLoginPayload({ email, password });
    if (validationError) {
      setError(validationError);
      return { user: null, error: validationError };
    }
    setLoading(true);
    setError(null);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const { data: profile, error: profileError } = await fetchUserProfile({
        uid: userCredential.user.uid,
      });

      if (profileError) {
        await signOut(auth);
        const message = "Failed to verify account. Please try again.";
        setError(message);
        return { user: null, error: message };
      }

      if (profile?.isDisabled) {
        await signOut(auth);
        const message =
          "Your account has been disabled. Please contact support.";
        setError(message);
        return { user: null, error: message };
      }

      await _registerPushToken(userCredential.user.uid);
      return { user: userCredential.user, error: null };
    } catch (err) {
      const message = resolveFirebaseError(err.code);
      setError(message);
      return { user: null, error: message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      await GoogleSignin.signOut();
      return { error: null };
    } catch (err) {
      const message = resolveFirebaseError(err.code);
      setError(message);
      return { error: message };
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    clearError,
    signUp,
    login,
    logout,
    signInWithGoogle,
  };
};

export default useAuth;