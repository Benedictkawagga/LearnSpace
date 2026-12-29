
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

interface AdminLayoutProps {
  children: ReactNode;
  title: string;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({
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
      <IonMenu contentId="admin-main" side="start">
        <IonHeader>
          <IonToolbar color="primary">
            <IonTitle>LearnSpace Admin</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent>
          <IonList>
            <IonItem button routerLink="/admin-dashboard">
              <IonLabel>Dashboard</IonLabel>
            </IonItem>

            <IonItem button routerLink="/admin/upload-material">
              <IonLabel>Upload Material</IonLabel>
            </IonItem>

            <IonItem button routerLink="/admin/manage-materials">
              <IonLabel>Manage Materials</IonLabel>
            </IonItem>

            <IonItem button routerLink="/admin/students">
              <IonLabel>Students</IonLabel>
            </IonItem>
          </IonList>
        </IonContent>
      </IonMenu>

      <IonPage id="admin-main">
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

export default AdminLayout;
