
import { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonPage,
  IonText,
  IonIcon,
  IonSpinner,
} from '@ionic/react';

import { eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { Link } from 'react-router-dom';

import { registerStudent } from '../../services/authService';
import './StudentsRegistrer.css';

const StudentsRegistrer: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleRegister = async (event: React.FormEvent) => {
    event.preventDefault();

    setErrorMessage('');
    setSuccessMessage('');

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phoneNumber.trim() ||
      !password ||
      !confirmPassword
    ) {
      setErrorMessage('Please complete all required fields.');
      return;
    }

    // Allow international phone numbers with 7–15 digits.
    const cleanedPhone = phoneNumber.replace(/[\s()-]/g, '');

    if (!/^\+?\d{7,15}$/.test(cleanedPhone)) {
      setErrorMessage('Please enter a valid phone number.');
      return;
    }

    if (password.length < 8) {
      setErrorMessage('Your password must contain at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Your passwords do not match.');
      return;
    }

    try {
      setLoading(true);

      const data = await registerStudent({
        fullName: fullName.trim(),
        email: email.trim(),
        phoneNumber: cleanedPhone,
        password,
      });

      if (data.user && !data.session) {
        setSuccessMessage(
          'Registration successful! Please check your email to confirm your account.',
        );
      } else {
        setSuccessMessage('Your account has been created successfully.');
      }

      setFullName('');
      setEmail('');
      setPhoneNumber('');
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Registration failed. Please try again.',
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
                <h1>Welcome to LearnSpace</h1>

                <p>
                  Your learning journey starts here. Access courses,
                  explore educational resources, connect with peers,
                  and achieve your academic goals.
                </p>

                <div className="welcome-divider"></div>

                <h3>Learn. Connect. Grow.</h3>

                <p className="welcome-subtext">
                  Empowering students through digital learning
                  and knowledge sharing.
                </p>

                <div className="welcome-features">
                  <div>
                    <span>01</span>
                    <p>Access Learning Materials</p>
                  </div>

                  <div>
                    <span>02</span>
                    <p>Connect with Other Students</p>
                  </div>

                  <div>
                    <span>03</span>
                    <p>Learn Anytime, Anywhere</p>
                  </div>
                </div>
              </div>

              <div className="welcome-bottom">
                Your digital university learning community.
              </div>

            </div>
          </section>

          {/* RIGHT REGISTRATION SECTION */}
          <section className="auth-form-section">

            <div className="auth-form-container">

              <div className="form-heading">
                <h1>Join LearnSpace</h1>

                <p>
                  Create your student account and start
                  exploring university learning resources.
                </p>
              </div>

              <form onSubmit={handleRegister}>

                <IonItem className="auth-input" lines="none">
                  <IonLabel position="stacked">Full Name</IonLabel>
                  <IonInput
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onIonInput={(event) =>
                      setFullName(event.detail.value ?? '')
                    }
                    required
                  />
                </IonItem>

                <IonItem className="auth-input" lines="none">
                  <IonLabel position="stacked">Email Address</IonLabel>
                  <IonInput
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onIonInput={(event) =>
                      setEmail(event.detail.value ?? '')
                    }
                    required
                  />
                </IonItem>

                {/* PHONE NUMBER FIELD */}
                <IonItem className="auth-input" lines="none">
                  <IonLabel position="stacked">Phone Number</IonLabel>
                  <IonInput
                    type="tel"
                    inputMode="tel"
                    placeholder="e.g. +256 7XX XXX XXX"
                    value={phoneNumber}
                    onIonInput={(event) =>
                      setPhoneNumber(event.detail.value ?? '')
                    }
                    required
                  />
                </IonItem>

                <IonItem className="auth-input" lines="none">
                  <IonLabel position="stacked">Password</IonLabel>

                  <IonInput
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    value={password}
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
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    <IonIcon
                      icon={showPassword ? eyeOffOutline : eyeOutline}
                    />
                  </IonButton>
                </IonItem>

                <IonItem className="auth-input" lines="none">
                  <IonLabel position="stacked">Confirm Password</IonLabel>

                  <IonInput
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onIonInput={(event) =>
                      setConfirmPassword(event.detail.value ?? '')
                    }
                    required
                  />

                  <IonButton
                    fill="clear"
                    slot="end"
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label="Toggle confirm password visibility"
                  >
                    <IonIcon
                      icon={
                        showConfirmPassword
                          ? eyeOffOutline
                          : eyeOutline
                      }
                    />
                  </IonButton>
                </IonItem>

                {errorMessage && (
                  <IonText color="danger">
                    <p className="auth-message">{errorMessage}</p>
                  </IonText>
                )}

                {successMessage && (
                  <IonText color="success">
                    <p className="auth-message">{successMessage}</p>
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
                    'CREATE ACCOUNT'
                  )}
                </IonButton>

              </form>

              <div className="auth-footer">
                Already have an account?{' '}
                <Link to="/student-login">Sign in</Link>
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

export default StudentsRegistrer;
