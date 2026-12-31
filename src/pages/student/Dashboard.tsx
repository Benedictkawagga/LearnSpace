
import { useEffect, useState } from 'react';

import {
  BookOpen,
  GraduationCap,
  Library,
  NotebookText,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import StudentLayout from '../../layouts/StudentLayout';
import './Dashboard.css';

// ========================================
// PROGRAMMES
// ========================================

const programmes = [
  { name: 'BSTAT', icon: GraduationCap },
  { name: 'BSAS', icon: BookOpen },
  { name: 'BPS', icon: Library },
  { name: 'QE', icon: NotebookText },
];

// ========================================
// RESOURCE CATEGORIES
// ========================================

const resourceCategories = [
  {
    title: 'Past Papers',
    subtitle: 'Examination Resources',
    description:
      'Access previous examination papers and prepare for your assessments.',
    className: 'past-papers',
    icon: 'PP',
    type: 'past_papers',
  },
  {
    title: 'Lecture Notes',
    subtitle: 'Academic Study Resources',
    description:
      'Explore lecture notes and learning materials for your course units.',
    className: 'lecture-notes',
    icon: 'LN',
    type: 'lecture_notes',
  },
  {
    title: 'Innovations',
    subtitle: 'Student Innovation Resources',
    description:
      'Discover innovative projects and creative academic work.',
    className: 'innovations',
    icon: 'IN',
    type: 'innovations',
  },
];

// ========================================
// HERO SLIDER IMAGES
// Images are stored in public/assets
// ========================================


const heroSlides = [
  {
    image: '/images.jpeg',
    alt: 'Digital technology and innovation',
    title: 'Technology for a Better Future',
    description:
      'Exploring innovation, research and digital transformation.',
    poster: false,
  },
  {
    image: '/Makerere.jpg',
    alt: 'Makerere University building',
    title: 'Welcome to Makerere University',
    description:
      'Knowledge, innovation and academic excellence.',
    poster: false,
  },
  {
    image: '/Adrian1.jpeg',
    alt: 'New month greeting poster',
    title: '',
    description: '',
    poster: true,
  },
  {
    image: '/Adrian2.jpeg',
    alt: 'Professional portrait',
    title: '',
    description:
      '',
    poster: false,
  },
];


// ========================================
// DASHBOARD COMPONENT
// ========================================

const Dashboard: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatic slider
  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((previous) =>
        (previous + 1) % heroSlides.length
      );
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  // Next slide
  const nextSlide = () => {
    setCurrentSlide((previous) =>
      (previous + 1) % heroSlides.length
    );
  };

  // Previous slide
  const previousSlide = () => {
    setCurrentSlide((previous) =>
      (previous - 1 + heroSlides.length) % heroSlides.length
    );
  };

  return (
    <StudentLayout title="Student Dashboard">

      <div className="dashboard-container">

        {/* =================================
            HERO IMAGE CAROUSEL
        ================================== */}

        <section
          className="dashboard-hero-slider"
          aria-label="Featured university images"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget as Node | null
              )
            ) {
              setIsPaused(false);
            }
          }}
        >

          {/* Slides */}
          {heroSlides.map((slide, index) => (
            <div
              key={slide.image}
              className={`dashboard-hero-slide ${
                currentSlide === index ? 'active' : ''
              } ${slide.poster ? 'poster-slide' : ''}`}
              aria-hidden={currentSlide !== index}
            >

              <img
                src={slide.image}
                alt={slide.alt}
                className="dashboard-hero-image"
              />

              {/* Text overlay */}
              {!slide.poster && (
                <div className="dashboard-hero-overlay">

                  <div className="dashboard-hero-content">

                    <h2>{slide.title}</h2>

                    <p>{slide.description}</p>

                  </div>

                </div>
              )}

            </div>
          ))}

          {/* Previous button */}
          <button
            type="button"
            className="dashboard-slider-arrow previous"
            onClick={previousSlide}
            aria-label="Previous image"
          >
            &#10094;
          </button>

          {/* Next button */}
          <button
            type="button"
            className="dashboard-slider-arrow next"
            onClick={nextSlide}
            aria-label="Next image"
          >
            &#10095;
          </button>

          {/* Navigation dots */}
          <div className="dashboard-slider-dots">

            {heroSlides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                className={
                  currentSlide === index ? 'active' : ''
                }
                onClick={() => setCurrentSlide(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-current={
                  currentSlide === index ? 'true' : undefined
                }
              />
            ))}

          </div>

        </section>

        {/* =================================
            DASHBOARD HEADING
        ================================== */}

        <div className="dashboard-heading">

          <h1>Learning Resources</h1>

          <p>
            Choose a resource category and continue your
            learning journey.
          </p>

        </div>

        {/* =================================
            RESOURCE CARDS
        ================================== */}

        <div className="dashboard-cards">

          {resourceCategories.map((category) => (

            <div
              className="dashboard-card"
              key={category.title}
            >

              {/* Card header */}
              <div
                className={`dashboard-card-header ${category.className}`}
              >

                <div>
                  <h2>{category.title}</h2>
                  <span>{category.subtitle}</span>
                </div>

                <div className="dashboard-card-symbol">
                  {category.icon}
                </div>

              </div>

              {/* Card body */}
              <div className="dashboard-card-body">

                <p className="dashboard-description">
                  {category.description}
                </p>

                {/* Innovations */}
                {category.type === 'innovations' ? (

                  <Link
                    to="/student/materials?type=innovations"
                    className="dashboard-resource-link"
                  >

                    <div className="resource-icon">
                      IN
                    </div>

                    <div className="resource-information">
                      <h3>Innovation Projects</h3>
                      <p>Explore available innovations</p>
                    </div>

                    <span className="resource-arrow">
                      ›
                    </span>

                  </Link>

                ) : (

                  /* Past papers and lecture notes */
                  <div className="dashboard-programmes">

                    {programmes.map((programme) => {

                      const ProgrammeIcon = programme.icon;

                      return (

                        <Link
                          key={programme.name}
                          to={`/student/materials?type=${category.type}&programme=${programme.name}`}
                          className="dashboard-programme-link"
                        >

                          <div className="programme-icon">
                            <ProgrammeIcon
                              size={28}
                              strokeWidth={1.8}
                            />
                          </div>

                          <div className="programme-information">

                            <h3>{programme.name}</h3>

                            <p>
                              Open {category.title.toLowerCase()}
                            </p>

                          </div>

                          <span className="resource-arrow">
                            ›
                          </span>

                        </Link>

                      );

                    })}

                  </div>

                )}

              </div>

            </div>

          ))}

        </div>

      </div>

    </StudentLayout>
  );
};

export default Dashboard;
