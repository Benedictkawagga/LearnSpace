
import { lazy, Suspense } from 'react';

import {
  IonApp,
  IonRouterOutlet,
  setupIonicReact,
} from '@ionic/react';

import { IonReactRouter } from '@ionic/react-router';
import { Navigate, Route } from 'react-router-dom';

import ProtectedStudentRoute from './components/ProtectedStudentRoute';
import ProtectedAdminRoute from './components/ProtectedAdminRoute';

// Lazy-loaded pages
const Home = lazy(() => import('./pages/Home'));

const StudentsRegistrer = lazy(
  () => import('./pages/auth/StudentsRegistrer')
);

const StudentsLogin = lazy(
  () => import('./pages/auth/StudentsLogin')
);

const AdminLogin = lazy(
  () => import('./pages/auth/AdminLogin')
);

const StudentDashboard = lazy(
  () => import('./pages/student/Dashboard')
);

const Materials = lazy(
  () => import('./pages/student/Materials')
);

const AdminDashboard = lazy(
  () => import('./pages/admin/Dashboard')
);

const UploadMaterial = lazy(
  () => import('./pages/admin/UploadMaterial')
);

const ManageMaterials = lazy(
  () => import('./pages/admin/ManageMaterials')
);

const Students = lazy(
  () => import('./pages/admin/Students')
);

// Loading component
const PageLoader = () => (
  <div style={{ padding: '30px', textAlign: 'center' }}>
    Loading LearnSpace...
  </div>
);

// Ionic styles
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';

// Theme
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>

          {/* Public pages */}
          <Route
            path="/home"
            element={
              <Suspense fallback={<PageLoader />}>
                <Home />
              </Suspense>
            }
          />

          <Route
            path="/student-register"
            element={
              <Suspense fallback={<PageLoader />}>
                <StudentsRegistrer />
              </Suspense>
            }
          />

          <Route
            path="/student-login"
            element={
              <Suspense fallback={<PageLoader />}>
                <StudentsLogin />
              </Suspense>
            }
          />

          <Route
            path="/admin-login"
            element={
              <Suspense fallback={<PageLoader />}>
                <AdminLogin />
              </Suspense>
            }
          />

          {/* Student pages */}
          <Route
            path="/student-dashboard"
            element={
              <ProtectedStudentRoute>
                <Suspense fallback={<PageLoader />}>
                  <StudentDashboard />
                </Suspense>
              </ProtectedStudentRoute>
            }
          />

          <Route
            path="/student/materials"
            element={
              <ProtectedStudentRoute>
                <Suspense fallback={<PageLoader />}>
                  <Materials />
                </Suspense>
              </ProtectedStudentRoute>
            }
          />

          {/* Administrator pages */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedAdminRoute>
                <Suspense fallback={<PageLoader />}>
                  <AdminDashboard />
                </Suspense>
              </ProtectedAdminRoute>
            }
          />

          <Route
            path="/admin/upload-material"
            element={
              <ProtectedAdminRoute>
                <Suspense fallback={<PageLoader />}>
                  <UploadMaterial />
                </Suspense>
              </ProtectedAdminRoute>
            }
          />

          <Route
            path="/admin/manage-materials"
            element={
              <ProtectedAdminRoute>
                <Suspense fallback={<PageLoader />}>
                  <ManageMaterials />
                </Suspense>
              </ProtectedAdminRoute>
            }
          />

          <Route
            path="/admin/students"
            element={
              <ProtectedAdminRoute>
                <Suspense fallback={<PageLoader />}>
                  <Students />
                </Suspense>
              </ProtectedAdminRoute>
            }
          />

          {/* Default route */}
          <Route
            path="/"
            element={<Navigate to="/home" replace />}
          />

          {/* Unknown routes */}
          <Route
            path="*"
            element={<Navigate to="/home" replace />}
          />

        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
