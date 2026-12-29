
import { useEffect, useState } from 'react';

import {
  IonCard,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonText,
  IonSpinner,
} from '@ionic/react';

import {
  Users,
  BookOpen,
  FileCheck,
  FileClock,
  Upload,
  Library,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../layouts/AdminLayout';
import { supabase } from '../../services/supabase';

import './Dashboard.css';

interface DashboardStats {
  students: number;
  materials: number;
  published: number;
  drafts: number;
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState<DashboardStats>({
    students: 0,
    materials: 0,
    published: 0,
    drafts: 0,
  });

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setErrorMessage('');

      try {
        const [
          studentsResult,
          materialsResult,
          publishedResult,
          draftsResult,
        ] = await Promise.all([
          supabase.from('profiles')
            .select('*', { count: 'exact', head: true })
            .eq('role', 'student'),

          supabase.from('materials')
            .select('*', { count: 'exact', head: true }),

          supabase.from('materials')
            .select('*', { count: 'exact', head: true })
            .eq('status', 'published'),

          supabase.from('materials')
            .select('*', { count: 'exact', head: true })
            .eq('status', 'draft'),
        ]);

        const results = [
          studentsResult,
          materialsResult,
          publishedResult,
          draftsResult,
        ];

        const failed = results.find(result => result.error);

        if (failed?.error) throw failed.error;

        setStats({
          students: studentsResult.count ?? 0,
          materials: materialsResult.count ?? 0,
          published: publishedResult.count ?? 0,
          drafts: draftsResult.count ?? 0,
        });

      } catch (error) {
        console.error('Dashboard statistics error:', error);
        setErrorMessage('Unable to load dashboard statistics.');
      } finally {
        setLoading(false);
      }
    };

    void fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Registered Students',
      value: stats.students,
      description: 'Total student accounts',
      icon: Users,
      color: 'blue',
    },
    {
      title: 'Total Materials',
      value: stats.materials,
      description: 'All uploaded resources',
      icon: BookOpen,
      color: 'purple',
    },
    {
      title: 'Published Materials',
      value: stats.published,
      description: 'Available to students',
      icon: FileCheck,
      color: 'green',
    },
    {
      title: 'Draft Materials',
      value: stats.drafts,
      description: 'Awaiting publication',
      icon: FileClock,
      color: 'orange',
    },
  ];

  return (
    <AdminLayout title="Admin Dashboard">

      <div className="admin-dashboard">

        {/* Welcome Banner */}
        <section className="admin-welcome">
          <div>
            <span className="welcome-tag">ADMINISTRATION OVERVIEW</span>
            <h1>Welcome to LearnSpace</h1>
            <p>
              Manage academic resources and monitor platform activities
              from one central dashboard.
            </p>
          </div>

          <div className="welcome-illustration">
            <GraduationCap size={76} />
          </div>
        </section>

        {/* Statistics */}
        <section className="dashboard-overview">
          <div className="dashboard-section-heading">
            <div>
              <h2>Platform Overview</h2>
              <p>Current LearnSpace statistics</p>
            </div>
          </div>

          {loading ? (
            <div className="dashboard-loading">
              <IonSpinner name="crescent" />
              <p>Loading statistics...</p>
            </div>
          ) : (
            <>
              {errorMessage && (
                <IonText color="danger">
                  <p>{errorMessage}</p>
                </IonText>
              )}

              <IonGrid>
                <IonRow>
                  {statCards.map((card) => {
                    const Icon = card.icon;

                    return (
                      <IonCol
                        key={card.title}
                        size="12"
                        sizeMd="6"
                        sizeLg="3"
                      >
                        <IonCard className="stat-card">
                          <IonCardContent>
                            <div className="stat-card-top">
                              <div className={`stat-icon ${card.color}`}>
                                <Icon size={23} />
                              </div>
                            </div>

                            <h2>{card.value}</h2>
                            <h3>{card.title}</h3>
                            <p>{card.description}</p>
                          </IonCardContent>
                        </IonCard>
                      </IonCol>
                    );
                  })}
                </IonRow>
              </IonGrid>
            </>
          )}
        </section>

        {/* Quick Actions */}
        <section className="quick-actions-section">
          <div className="dashboard-section-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>Frequently used administration tools</p>
            </div>
          </div>

          <IonGrid>
            <IonRow>

              <IonCol size="12" sizeMd="4">
                <IonCard className="action-card">
                  <IonCardContent>
                    <div className="action-icon upload">
                      <Upload size={25} />
                    </div>

                    <h3>Upload Material</h3>
                    <p>
                      Add new past papers, lecture notes and
                      innovations.
                    </p>

                    <IonButton
                      expand="block"
                      onClick={() => navigate('/admin/upload-material')}
                    >
                      Upload Material <ArrowRight size={17} />
                    </IonButton>
                  </IonCardContent>
                </IonCard>
              </IonCol>

              <IonCol size="12" sizeMd="4">
                <IonCard className="action-card">
                  <IonCardContent>
                    <div className="action-icon library">
                      <Library size={25} />
                    </div>

                    <h3>Manage Materials</h3>
                    <p>
                      View, edit, publish and organise uploaded
                      resources.
                    </p>

                    <IonButton
                      expand="block"
                      fill="outline"
                      onClick={() => navigate('/admin/manage-materials')}
                    >
                      Manage Materials <ArrowRight size={17} />
                    </IonButton>
                  </IonCardContent>
                </IonCard>
              </IonCol>

              <IonCol size="12" sizeMd="4">
                <IonCard className="action-card">
                  <IonCardContent>
                    <div className="action-icon students">
                      <Users size={25} />
                    </div>

                    <h3>Manage Students</h3>
                    <p>
                      View registered students and their account
                      information.
                    </p>

                    <IonButton
                      expand="block"
                      fill="outline"
                      onClick={() => navigate('/admin/students')}
                    >
                      View Students <ArrowRight size={17} />
                    </IonButton>
                  </IonCardContent>
                </IonCard>
              </IonCol>

            </IonRow>
          </IonGrid>
        </section>

      </div>
    </AdminLayout>
  );
};

export default Dashboard;
