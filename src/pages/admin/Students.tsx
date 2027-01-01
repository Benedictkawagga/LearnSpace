
import { useEffect, useState } from 'react';

import {
  IonSpinner,
  IonText,
  IonButton,
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
} from '@ionic/react';

import { Eye, X } from 'lucide-react';

import AdminLayout from '../../layouts/AdminLayout';
import { supabase } from '../../services/supabase';

import './Students.css';

interface Student {
  id: string;
  full_name: string;
  email: string | null;
  phone_number: string | null;
  role: string;
  created_at: string;
}

const Students: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] =
    useState<Student | null>(null);

  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      setErrorMessage('');

      const { data, error } = await supabase
        .from('profiles')
        .select(
          'id, full_name, email, phone_number, role, created_at'
        )
        .eq('role', 'student')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Student fetching error:', error);
        setErrorMessage('Unable to load registered students.');
      } else {
        setStudents(data ?? []);
      }

      setLoading(false);
    };

    void fetchStudents();
  }, []);

  // Filter students by name, email or phone number
  const filteredStudents = students.filter((student) => {
    const search = searchTerm.trim().toLowerCase();

    return (
      student.full_name.toLowerCase().includes(search) ||
      (student.email ?? '').toLowerCase().includes(search) ||
      (student.phone_number ?? '').toLowerCase().includes(search)
    );
  });

  return (
    <AdminLayout title="Manage Students">
      <div className="students-page">

        {/* Page Heading */}
        <div className="students-heading">
          <div>
            <h1>Manage Students</h1>
            <p>
              View and monitor registered student accounts.
            </p>
          </div>
        </div>

        {/* Students Summary */}
        <div className="students-summary">
          <h2>Registered Students</h2>

          {/* Search Bar */}
          <div className="students-search">
            <input
              type="text"
              placeholder="Search by name, email or phone number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <p>
            Total students: {filteredStudents.length}
          </p>

          {/* Loading State */}
          {loading ? (
            <div className="students-loading">
              <IonSpinner name="crescent" />
              <p>Loading students...</p>
            </div>
          ) : errorMessage ? (
            <IonText color="danger">
              {errorMessage}
            </IonText>
          ) : filteredStudents.length === 0 ? (
            <p>
              {searchTerm.trim()
                ? 'No students match your search.'
                : 'No registered students found.'}
            </p>
          ) : (

            /* Students Table */
            <div className="students-table">
              <table>
                <thead>
                  <tr>
                    <th>Full Name</th>
                    <th>Email Address</th>
                    <th>Phone Number</th>
                    <th>Registration Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>
                        {student.full_name || 'No name provided'}
                      </td>

                      <td>
                        {student.email || 'Email unavailable'}
                      </td>

                      <td>
                        {student.phone_number || 'Not provided'}
                      </td>

                      <td>
                        {new Date(
                          student.created_at
                        ).toLocaleDateString()}
                      </td>

                      <td>
                        <IonButton
                          size="small"
                          fill="outline"
                          onClick={() => setSelectedStudent(student)}
                        >
                          <Eye size={16} />
                          <span style={{ marginLeft: '6px' }}>
                            View Details
                          </span>
                        </IonButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Student Details Modal */}
        <IonModal
          isOpen={selectedStudent !== null}
          onDidDismiss={() => setSelectedStudent(null)}
          className="student-details-modal"
        >
          <IonHeader>
            <IonToolbar>
              <IonTitle>Student Details</IonTitle>

              <IonButtons slot="end">
                <IonButton
                  onClick={() => setSelectedStudent(null)}
                >
                  <X size={20} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>

          <IonContent className="ion-padding">
            {selectedStudent && (
              <div className="student-details-content">
                <h2>
                  {selectedStudent.full_name || 'No name provided'}
                </h2>

                <div className="student-detail-item">
                  <span>Full Name</span>
                  <strong>
                    {selectedStudent.full_name || 'Not provided'}
                  </strong>
                </div>

                <div className="student-detail-item">
                  <span>Email Address</span>
                  <strong>
                    {selectedStudent.email || 'Not available'}
                  </strong>
                </div>

                <div className="student-detail-item">
                  <span>Phone Number</span>
                  <strong>
                    {selectedStudent.phone_number || 'Not provided'}
                  </strong>
                </div>

                <div className="student-detail-item">
                  <span>Account Role</span>
                  <strong>{selectedStudent.role}</strong>
                </div>

                <div className="student-detail-item">
                  <span>Registration Date</span>
                  <strong>
                    {new Date(
                      selectedStudent.created_at
                    ).toLocaleDateString()}
                  </strong>
                </div>

                <div className="student-detail-item">
                  <span>Account ID</span>
                  <strong>{selectedStudent.id}</strong>
                </div>

                <IonButton
                  expand="block"
                  onClick={() => setSelectedStudent(null)}
                >
                  Close
                </IonButton>
              </div>
            )}
          </IonContent>
        </IonModal>

      </div>
    </AdminLayout>
  );
};

export default Students;
