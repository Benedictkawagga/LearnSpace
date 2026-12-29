import { useEffect, useState, type ReactNode } from 'react';

import {
  IonContent,
  IonPage,
  IonSpinner,
} from '@ionic/react';

import { Navigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import { supabase } from '../services/supabase';

interface ProtectedStudentRouteProps {
  children: ReactNode;
}

const ProtectedStudentRoute: React.FC<ProtectedStudentRouteProps> = ({
  children,
}) => {
  const { user, loading } = useAuth();

  const [checkingRole, setCheckingRole] = useState(true);
  const [isStudent, setIsStudent] = useState(false);

  useEffect(() => {
    let active = true;

    const verifyStudent = async () => {
      if (loading) return;

      if (!user) {
        if (active) {
          setIsStudent(false);
          setCheckingRole(false);
        }
        return;
      }

      setCheckingRole(true);

      const { data, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

      if (active) {
        setIsStudent(!error && data?.role === 'student');
        setCheckingRole(false);
      }
    };

    void verifyStudent();

    return () => {
      active = false;
    };
  }, [user, loading]);

  if (loading || checkingRole) {
    return (
      <IonPage>
        <IonContent className="ion-padding">
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '80vh',
            }}
          >
            <IonSpinner name="crescent" />
          </div>
        </IonContent>
      </IonPage>
    );
  }

  if (!user || !isStudent) {
    return <Navigate to="/student-login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedStudentRoute;