
import {
  IonContent,
  IonIcon,
  IonPage,
} from '@ionic/react';

import {
  bookOutline,
  documentTextOutline,
  schoolOutline,
  bulbOutline,
  arrowForwardOutline,
  searchOutline,
  personOutline,
  personAddOutline,
  shieldCheckmarkOutline,
} from 'ionicons/icons';

import { Link } from 'react-router-dom';

import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="landing-page">

          {/* Navigation */}
          <header className="site-header">
            <Link to="/home" className="brand">
              <span className="brand-icon">
                <IonIcon icon={bookOutline} />
              </span>
              <span>Learn<span className="brand-highlight">Space</span></span>
            </Link>
            
          </header>

          {/* Hero Section */}
          <section className="hero-section" id="home">
            <div className="hero-content">
              <span className="hero-label">
                YOUR UNIVERSITY LEARNING HUB
              </span>

              <h1>
                Learn. Discover.
                <span> Achieve More.</span>
              </h1>

              <p>
                Access lecture notes, past examination papers and
                student innovations in one organised learning space.
              </p>

              <Link to="/student-login" className="hero-button">
                Access Learning Resources
                <IonIcon icon={arrowForwardOutline} />
              </Link>

              <div className="hero-features">
                <span>✓ Organised resources</span>
                <span>✓ Easy access</span>
                <span>✓ Academic support</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-card">
                <div className="visual-icon">
                  <IonIcon icon={schoolOutline} />
                </div>
                <h3>Your Learning Journey</h3>
                <p>Everything you need to support your academic progress.</p>

                <div className="visual-resource">
                  <IonIcon icon={documentTextOutline} />
                  <span>Past Examination Papers</span>
                </div>

                <div className="visual-resource">
                  <IonIcon icon={bookOutline} />
                  <span>Lecture Notes</span>
                </div>

                <div className="visual-resource">
                  <IonIcon icon={bulbOutline} />
                  <span>Student Innovations</span>
                </div>
              </div>
            </div>
          </section>

          {/* Resource Categories */}
          <section className="resources-section" id="resources">
            <div className="section-heading">
              <span>LEARNING MATERIALS</span>
              <h2>Explore Our Resources</h2>
              <p>
                Find academic materials that support your studies
                and help you prepare for success.
              </p>
            </div>

            <div className="resource-grid">
              <article className="resource-card">
                <div className="resource-icon blue">
                  <IonIcon icon={documentTextOutline} />
                </div>
                <h3>Past Papers</h3>
                <p>
                  Access previous examination papers to support
                  your revision and exam preparation.
                </p>
                <Link to="/student-login">
                  Explore <IonIcon icon={arrowForwardOutline} />
                </Link>
              </article>

              <article className="resource-card">
                <div className="resource-icon purple">
                  <IonIcon icon={bookOutline} />
                </div>
                <h3>Lecture Notes</h3>
                <p>
                  Find organised lecture notes and learning
                  materials for your course units.
                </p>
                <Link to="/student-login">
                  Explore <IonIcon icon={arrowForwardOutline} />
                </Link>
              </article>

              <article className="resource-card">
                <div className="resource-icon orange">
                  <IonIcon icon={bulbOutline} />
                </div>
                <h3>Innovations</h3>
                <p>
                  Discover creative projects and innovations
                  developed within the university.
                </p>
                <Link to="/student-login">
                  Explore <IonIcon icon={arrowForwardOutline} />
                </Link>
              </article>
            </div>
          </section>

          {/* Programmes */}
          <section className="programmes-section" id="programmes">
            <div className="section-heading">
              <span>ACADEMIC PROGRAMMES</span>
              <h2>Find Resources by Programme</h2>
              <p>
                Learning materials organised according to your
                academic programme.
              </p>
            </div>

            <div className="programme-grid">
              <div className="programme-card">BSTAT</div>
              <div className="programme-card">BSAS</div>
              <div className="programme-card">BPS</div>
              <div className="programme-card">QE</div>
            </div>
          </section>

          {/* About */}
          <section className="about-section" id="about">
            <div>
              <span>ABOUT LEARNSPACE</span>
              <h2>A better way to access academic resources.</h2>
              <p>
                LearnSpace provides a central platform where students
                can discover academic materials while administrators
                manage and publish learning resources.
              </p>
            </div>
            <div className="about-icon">
              <IonIcon icon={searchOutline} />
            </div>
          </section>

          {/* Account Access */}
          <section className="resources-section">
            <div className="section-heading">
              <span>ACCOUNT ACCESS</span>
              <h2>Get Started with LearnSpace</h2>
            </div>

            <div className="resource-grid">
              <article className="resource-card">
                <IonIcon icon={personOutline} />
                <h3>Student Login</h3>
                <p>Access your student learning portal.</p>
                <Link to="/student-login">Login</Link>
              </article>

              <article className="resource-card">
                <IonIcon icon={personAddOutline} />
                <h3>Student Registration</h3>
                <p>Create your LearnSpace student account.</p>
                <Link to="/student-register">Register</Link>
              </article>

              <article className="resource-card">
                <IonIcon icon={shieldCheckmarkOutline} />
                <h3>Administrator</h3>
                <p>Access the administration portal.</p>
                <Link to="/admin-login">Admin Login</Link>
              </article>
            </div>
          </section>

          {/* Footer */}
          <footer className="site-footer">
            <div className="brand footer-brand">
              <span className="brand-icon">
                <IonIcon icon={bookOutline} />
              </span>
              <span>Learn<span className="brand-highlight">Space</span></span>
            </div>

            <p>Supporting learning through accessible academic resources.</p>
            <small>
              © {new Date().getFullYear()} LearnSpace. All rights reserved.
            </small>
          </footer>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
