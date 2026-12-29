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

import { loginStudent } from '../../services/authService';
import './StudentsRegistrer.css';

const StudentsLogin: React.FC = () => {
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

      await loginStudent(email.trim(), password);

      navigate('/student-dashboard', { replace: true });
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

          {/* LEFT WELCOME SECTION */}
          <section className="auth-welcome">
            <div className="welcome-overlay">

              <div className="welcome-brand">
                <span className="brand-icon">L</span>
                <span>LearnSpace</span>
              </div>

              <div className="welcome-message">
                <h1>Welcome Back to LearnSpace</h1>

                <p>
                  Continue your learning journey. Access your
                  university resources, explore course materials
                  and stay connected with your academic community.
                </p>

                <div className="welcome-divider"></div>

                <h3>Learn. Connect. Grow.</h3>

                <p className="welcome-subtext">
                  Your academic resources are always within reach.
                  Sign in and continue where you left off.
                </p>

                <div className="welcome-features">
                  <div>
                    <span>01</span>
                    <p>Access Learning Materials</p>
                  </div>

                  <div>
                    <span>02</span>
                    <p>Explore Academic Resources</p>
                  </div>

                  <div>
                    <span>03</span>
                    <p>Stay Updated</p>
                  </div>
                </div>
              </div>

              <div className="welcome-bottom">
                Your digital university learning community.
              </div>

            </div>
          </section>

          {/* RIGHT LOGIN SECTION */}
          <section className="auth-form-section">

            <div className="auth-form-container">

              <div className="form-heading">
                <h1>Welcome Back</h1>

                <p>
                  Sign in to your student account to access
                  your university learning resources.
                </p>
              </div>

              <form onSubmit={handleLogin}>

                <IonItem className="auth-input" lines="none">
                  <IonLabel position="stacked">
                    Email Address
                  </IonLabel>

                  <IonInput
                    type="email"
                    placeholder="Enter your email address"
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
                    className="password-toggle"
                    disabled={loading}
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label="Toggle password visibility"
                  >
                    <IonIcon
                      icon={
                        showPassword
                          ? eyeOffOutline
                          : eyeOutline
                      }
                    />
                  </IonButton>
                </IonItem>

                {errorMessage && (
                  <IonText color="danger">
                    <p className="auth-message">
                      {errorMessage}
                    </p>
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
                    'SIGN IN'
                  )}
                </IonButton>

              </form>

              <div className="auth-footer">
                Don't have an account?{' '}
                <Link to="/student-register">
                  Create Account
                </Link>
              </div>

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

export default StudentsLogin;