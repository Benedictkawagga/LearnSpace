
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Analytics } from '@vercel/analytics/react';
import { Navigate, Route } from 'react-router-dom';

import ProtectedAdminRoute from './components/ProtectedAdminRoute';
import ProtectedStudentRoute from './components/ProtectedStudentRoute';
import Home from './pages/Home';
import AdminDashboard from './pages/admin/Dashboard';
import ManageMaterials from './pages/admin/ManageMaterials';
import Students from './pages/admin/Students';
import UploadMaterial from './pages/admin/UploadMaterial';
import AdminLogin from './pages/auth/AdminLogin';
import StudentsLogin from './pages/auth/StudentsLogin';
import StudentsRegistrer from './pages/auth/StudentsRegistrer';
import StudentDashboard from './pages/student/Dashboard';
import Materials from './pages/student/Materials';

/* Ionic styles */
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

/* Theme */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>
        {/* Public pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/student-register" element={<StudentsRegistrer />} />
        <Route path="/student-login" element={<StudentsLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Student pages */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedStudentRoute>
              <StudentDashboard />
            </ProtectedStudentRoute>
          }
        />

        <Route
          path="/student/materials"
          element={
            <ProtectedStudentRoute>
              <Materials />
            </ProtectedStudentRoute>
          }
        />

        {/* Administrator pages */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="/admin/upload-material"
          element={
            <ProtectedAdminRoute>
              <UploadMaterial />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="/admin/manage-materials"
          element={
            <ProtectedAdminRoute>
              <ManageMaterials />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="/admin/students"
          element={
            <ProtectedAdminRoute>
              <Students />
            </ProtectedAdminRoute>
          }
        />

        {/* Default route */}
        <Route path="/" element={<Navigate to="/home" replace />} />
      </IonRouterOutlet>
    </IonReactRouter>
    <Analytics />
  </IonApp>
);

export default App;
