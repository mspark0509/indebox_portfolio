import { create } from 'zustand';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase/firebase';

// 시연용 임시 계정 (firebase를 거치지 않고 바로 로그인)
export const DEMO_ACCOUNT = {
  email: 'demo@indebox.co.kr',
  password: 'indebox1234',
  name: '인디박스',
};
const DEMO_KEY = 'indebox-demo-user';

const errorMessages = {
  'auth/invalid-email': '이메일 주소를 다시 확인해 주세요.',
  'auth/invalid-credential': '이메일 또는 비밀번호가 맞지 않습니다.',
  'auth/email-already-in-use': '이미 가입된 이메일입니다.',
  'auth/weak-password': '비밀번호는 6자 이상 입력해 주세요.',
  'auth/popup-closed-by-user': '로그인 창이 닫혔습니다.',
  'auth/popup-blocked': '팝업 차단을 해제한 뒤 다시 시도해 주세요.',
  'auth/network-request-failed': '네트워크 연결을 확인해 주세요.',
};

const toMessage = (err) => errorMessages[err?.code] ?? '로그인 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.';

// 화면에서 쓰는 정보만 꺼내서 저장
const toProfile = (user, name) =>
  user ? { uid: user.uid, email: user.email, name: name || user.displayName || user.email.split('@')[0] } : null;

const demoProfile = { uid: 'demo', email: DEMO_ACCOUNT.email, name: DEMO_ACCOUNT.name };
const isDemoSaved = () => localStorage.getItem(DEMO_KEY) === 'true';

export const useAuthStore = create((set) => ({
  user: null,
  // 로그인 상태 확인이 끝났는지 여부
  ready: false,

  // 로그인 상태 구독 (구독 해제 함수를 반환)
  initAuth: () =>
    onAuthStateChanged(auth, (user) => {
      set({ user: user ? toProfile(user) : isDemoSaved() ? demoProfile : null, ready: true });
    }),

  onLogin: async (email, password) => {
    if (email === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password) {
      localStorage.setItem(DEMO_KEY, 'true');
      set({ user: demoProfile });
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      throw new Error(toMessage(err));
    }
  },

  onJoin: async (name, email, password) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName: name.trim() });
      set({ user: toProfile(result.user, name.trim()) });
    } catch (err) {
      throw new Error(toMessage(err));
    }
  },

  onGoogleLogin: async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      throw new Error(toMessage(err));
    }
  },

  onLogout: async () => {
    localStorage.removeItem(DEMO_KEY);
    set({ user: null });
    await signOut(auth);
  },
}));
