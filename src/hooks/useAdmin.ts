import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { User, Session } from '@supabase/supabase-js';

export function useAdmin() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasCheckedAuth, setHasCheckedAuth] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          // Use setTimeout to avoid race conditions with Supabase auth
          setTimeout(() => {
            checkAdminRole(session.user.id);
          }, 0);
        } else {
          setIsAdmin(false);
          setIsLoading(false);
          setHasCheckedAuth(true);
          // Redirect to login if not on login page
          if (location.pathname !== '/admin/login') {
            navigate('/admin/login');
          }
        }
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        checkAdminRole(session.user.id);
      } else {
        setIsLoading(false);
        setHasCheckedAuth(true);
        // Redirect to login if not on login page
        if (location.pathname !== '/admin/login') {
          navigate('/admin/login');
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate, location.pathname]);

  const checkAdminRole = async (userId: string) => {
    try {
      const { data: roles, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .eq('role', 'admin');

      if (error) {
        console.error('Error checking admin role:', error);
        setIsAdmin(false);
        setIsLoading(false);
        setHasCheckedAuth(true);
        navigate('/admin/login');
        return;
      }

      const hasAdminRole = roles && roles.length > 0;
      setIsAdmin(hasAdminRole);
      setIsLoading(false);
      setHasCheckedAuth(true);

      if (!hasAdminRole && location.pathname !== '/admin/login') {
        navigate('/admin/login');
      }
    } catch (err) {
      console.error('Error in checkAdminRole:', err);
      setIsAdmin(false);
      setIsLoading(false);
      setHasCheckedAuth(true);
      navigate('/admin/login');
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  return { user, session, isAdmin, isLoading, hasCheckedAuth, signOut };
}
