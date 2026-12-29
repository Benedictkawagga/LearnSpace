
import { useState, type ReactNode } from 'react';

import {
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
} from '@ionic/react';

import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../services/authService';

interface StudentLayoutProps {
  children: ReactNode;
  title: string;
}

const StudentLayout: React.FC<StudentLayoutProps> = ({
  children,
  title,
}) => {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await logoutUser();

      navigate('/student-login', { replace: true });
    } catch (error) {
      console.error('Logout failed:', error);
      alert('Unable to log out. Please try again.');
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <IonMenu contentId="student-main" side="start">
        <IonHeader>
          <IonToolbar color="primary">
            <IonTitle>LearnSpace</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent>
          <IonList>
            <IonItem button routerLink="/student-dashboard">
              <IonLabel>Dashboard</IonLabel>
            </IonItem>

            <IonItem disabled>
              <IonLabel>Programmes</IonLabel>
            </IonItem>

            <IonItem button routerLink="/student/materials">
              <IonLabel>Learning Materials</IonLabel>
            </IonItem>

            <IonItem disabled>
              <IonLabel>Notifications</IonLabel>
            </IonItem>

            <IonItem disabled>
              <IonLabel>My Profile</IonLabel>
            </IonItem>
          </IonList>
        </IonContent>
      </IonMenu>

      <IonPage id="student-main">
        <IonHeader>
          <IonToolbar color="primary">
            <IonButtons slot="start">
              <IonMenuButton />
            </IonButtons>

            <IonTitle>{title}</IonTitle>

            <IonButtons slot="end">
              <IonButton
                onClick={handleLogout}
                disabled={loggingOut}
              >
                {loggingOut ? 'Logging out...' : 'Logout'}
              </IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding">
          {children}
        </IonContent>
      </IonPage>
    </>
  );
};

export default StudentLayout;
