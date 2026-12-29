import {
  BookOpen,
  GraduationCap,
  Library,
  NotebookText,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import StudentLayout from '../../layouts/StudentLayout';
import './Dashboard.css';

const programmes = [
  { name: 'BSAT', icon: GraduationCap },
  { name: 'BSAS', icon: BookOpen },
  { name: 'BPS', icon: Library },
  { name: 'QE', icon: NotebookText },
];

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

const Dashboard: React.FC = () => {
  return (
    <StudentLayout title="Student Dashboard">
      <div className="dashboard-container">

        <div className="dashboard-heading">
          <h1>Learning Resources</h1>
          <p>
            Choose a resource category and continue your
            learning journey.
          </p>
        </div>

        <div className="dashboard-cards">
          {resourceCategories.map((category) => (
            <div
              className="dashboard-card"
              key={category.title}
            >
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

              <div className="dashboard-card-body">
                <p className="dashboard-description">
                  {category.description}
                </p>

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

                    <span className="resource-arrow">›</span>
                  </Link>
                ) : (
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
        <ProgrammeIcon size={28} strokeWidth={1.8} />
      </div>

      <div className="programme-information">
        <h3>{programme.name}</h3>
        <p>Open {category.title.toLowerCase()}</p>
      </div>

      <span className="resource-arrow">›</span>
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
