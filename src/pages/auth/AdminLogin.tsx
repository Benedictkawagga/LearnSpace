
import { useState, type FormEvent } from 'react';

import {
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonPage,
  IonSpinner,
  IonText,
} from '@ionic/react';

import { eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { Link, useNavigate } from 'react-router-dom';

import { supabase } from '../../services/supabase';
import './StudentsRegistrer.css';

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password) {
      setErrorMessage('Please enter your email address and password.');
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();

      if (profileError || profile?.role !== 'admin') {
        await supabase.auth.signOut();
        throw new Error('Access denied. This account is not an administrator.');
      }

      navigate('/admin-dashboard', { replace: true });

    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Login failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen className="register-content">
        <div className="auth-page">

          <section className="auth-welcome">
            <div className="welcome-overlay">
              <div className="welcome-brand">
                <span className="brand-icon">L</span>
                <span>LearnSpace</span>
              </div>

              <div className="welcome-message">
                <h1>Administrator Portal</h1>

                <p>
                  Manage learning resources, oversee student accounts
                  and maintain the LearnSpace learning platform.
                </p>

                <div className="welcome-divider"></div>

                <h3>Manage. Organise. Support.</h3>

                <p className="welcome-subtext">
                  Sign in using your authorised administrator account.
                </p>
              </div>

              <div className="welcome-bottom">
                LearnSpace Administration
              </div>
            </div>
          </section>

          <section className="auth-form-section">
            <div className="auth-form-container">

              <div className="form-heading">
                <h1>Administrator Login</h1>

                <p>
                  Sign in to access the LearnSpace administration portal.
                </p>
              </div>

              <form onSubmit={handleLogin}>

                <IonItem className="auth-input" lines="none">
                  <IonLabel position="stacked">
                    Email Address
                  </IonLabel>

                  <IonInput
                    type="email"
                    placeholder="Enter administrator email"
                    value={email}
                    disabled={loading}
                    onIonInput={(event) =>
                      setEmail(event.detail.value ?? '')
                    }
                    required
                  />
                </IonItem>

                <IonItem className="auth-input" lines="none">
                  <IonLabel position="stacked">
                    Password
                  </IonLabel>

                  <IonInput
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    disabled={loading}
                    onIonInput={(event) =>
                      setPassword(event.detail.value ?? '')
                    }
                    required
                  />

                  <IonButton
                    fill="clear"
                    slot="end"
                    type="button"
                    disabled={loading}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <IonIcon
                      icon={showPassword ? eyeOffOutline : eyeOutline}
                    />
                  </IonButton>
                </IonItem>

                {errorMessage && (
                  <IonText color="danger">
                    <p className="auth-message">{errorMessage}</p>
                  </IonText>
                )}

                <IonButton
                  expand="block"
                  type="submit"
                  className="auth-submit"
                  disabled={loading}
                >
                  {loading ? (
                    <IonSpinner name="crescent" />
                  ) : (
                    'ADMINISTRATOR SIGN IN'
                  )}
                </IonButton>

              </form>

              <div className="auth-back">
                <Link to="/home">Back to Home</Link>
              </div>

            </div>
          </section>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default AdminLogin;
