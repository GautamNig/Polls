import { Session, User } from '@supabase/supabase-js';
import {
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { supabase } from '../lib/supabase';

type AuthContext = {
  session: Session | null;
  user: User | null;
  isAuthenticated: boolean;
};

const AuthCtx = createContext<AuthContext>({
  session: null,
  user: null,
  isAuthenticated: false,
});

export default function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      if (!session) {
        console.log('Signing in anonymously');
        supabase.auth.signInAnonymously();
        console.log(session);
      }
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      console.log('Auth state changed', { event: _event, session });
      if (!session) {
        console.log('Signing in anonymously');
        supabase.auth.signInAnonymously();
      }
    });
  }, []);

  return (
    <AuthCtx.Provider
      value={{
        session,
        user: session?.user,
        isAuthenticated: !!session?.user && !session.user.is_anonymous,
      }}
    >
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
