import { useState } from 'react';

import {
  IonButton,
  IonSelect,
  IonSelectOption,
  IonInput,
  IonLabel,
  IonItem,
  IonText,
  IonSpinner,
} from '@ionic/react';

import {
  Upload,
  FileText,
  BookOpen,
  GraduationCap,
  CalendarDays,
} from 'lucide-react';

import AdminLayout from '../../layouts/AdminLayout';
import { supabase } from '../../services/supabase';

import './UploadMaterial.css';

const UploadMaterial: React.FC = () => {
  const [title, setTitle] = useState('');
  const [programme, setProgramme] = useState('');
  const [resourceType, setResourceType] = useState('');
  const [courseUnitName, setCourseUnitName] = useState('');
  const [courseUnitCode, setCourseUnitCode] = useState('');
  const [yearOfStudy, setYearOfStudy] = useState<number | undefined>();
  const [semester, setSemester] = useState<number | undefined>();
  const [academicYear, setAcademicYear] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState('draft');

  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const handleUpload = async (event: React.FormEvent) => {
    event.preventDefault();

    setMessage('');
    setError(false);

    if (
      !title ||
      !programme ||
      !resourceType ||
      !yearOfStudy ||
      !semester ||
      !file
    ) {
      setMessage('Please complete all required fields and select a PDF.');
      setError(true);
      return;
    }

    if (file.type !== 'application/pdf') {
      setMessage('Please select a PDF document.');
      setError(true);
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setMessage('The PDF must not exceed 20 MB.');
      setError(true);
      return;
    }

    setUploading(true);

    let storagePath = '';

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error('Please log in before uploading materials.');
      }

      const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');

      storagePath =
        `${programme}/${resourceType}/${crypto.randomUUID()}-${safeFileName}`;

      const { error: storageError } = await supabase.storage
        .from('learning-materials')
        .upload(storagePath, file, {
          contentType: 'application/pdf',
          upsert: false,
        });

      if (storageError) throw storageError;

      const { error: databaseError } = await supabase
        .from('materials')
        .insert({
          title,
          programme,
          resource_type: resourceType,
          course_unit_name: courseUnitName || null,
          course_unit_code: courseUnitCode || null,
          year_of_study: yearOfStudy,
          semester,
          academic_year: academicYear || null,
          file_name: file.name,
          storage_path: storagePath,
          mime_type: file.type,
          file_size: file.size,
          status,
          uploaded_by: user.id,
          published_at: status === 'published'
            ? new Date().toISOString()
            : null,
        });

      if (databaseError) {
        await supabase.storage
          .from('learning-materials')
          .remove([storagePath]);

        storagePath = '';
        throw databaseError;
      }

      setMessage(
        status === 'published'
          ? 'Material uploaded and published successfully!'
          : 'Material uploaded successfully as a draft!'
      );

      setTitle('');
      setProgramme('');
      setResourceType('');
      setCourseUnitName('');
      setCourseUnitCode('');
      setYearOfStudy(undefined);
      setSemester(undefined);
      setAcademicYear('');
      setFile(null);
      setStatus('draft');

      const fileInput = document.getElementById(
        'material-file'
      ) as HTMLInputElement | null;

      if (fileInput) fileInput.value = '';
    } catch (err) {
      console.error('Material upload error:', err);

      setMessage(
        err instanceof Error
          ? err.message
          : 'Upload failed. Please try again.'
      );

      setError(true);
    } finally {
      setUploading(false);
    }
  };

  return (
    <AdminLayout title="Upload Learning Material">
      <div className="upload-page">

        <div className="upload-heading">
          <div>
            <h1>Upload Learning Material</h1>
            <p>
              Add past papers, lecture notes and innovation resources
              to the LearnSpace library.
            </p>
          </div>

          <div className="upload-heading-icon">
            <Upload size={28} />
          </div>
        </div>

        <form onSubmit={handleUpload} className="upload-form">

          <div className="upload-section-heading">
            <FileText size={20} />
            <div>
              <h2>Material Information</h2>
              <p>Provide the details of the learning resource.</p>
            </div>
          </div>

          <div className="upload-fields">

            <div className="upload-field full-width">
              <IonItem lines="none" className="upload-input">
                <IonLabel position="stacked">Material Title *</IonLabel>
                <IonInput
                  value={title}
                  placeholder="Enter material title"
                  onIonChange={(e) => setTitle(e.detail.value || '')}
                  required
                />
              </IonItem>
            </div>

            <div className="upload-field">
              <IonItem lines="none" className="upload-input">
                <IonLabel position="stacked">Programme *</IonLabel>
                <IonSelect
                  value={programme}
                  placeholder="Select programme"
                  onIonChange={(e) => setProgramme(e.detail.value)}
                  interface="popover"
                >
                  <IonSelectOption value="BSTAT">BSTAT</IonSelectOption>
                  <IonSelectOption value="BSAS">BSAS</IonSelectOption>
                  <IonSelectOption value="BPS">BPS</IonSelectOption>
                  <IonSelectOption value="QE">QE</IonSelectOption>
                </IonSelect>
              </IonItem>
            </div>

            <div className="upload-field">
              <IonItem lines="none" className="upload-input">
                <IonLabel position="stacked">Resource Type *</IonLabel>
                <IonSelect
                  value={resourceType}
                  placeholder="Select resource type"
                  onIonChange={(e) => setResourceType(e.detail.value)}
                  interface="popover"
                >
                  <IonSelectOption value="past_paper">
                    Past Papers
                  </IonSelectOption>
                  <IonSelectOption value="lecture_note">
                    Lecture Notes
                  </IonSelectOption>
                  <IonSelectOption value="innovation">
                    Innovations
                  </IonSelectOption>
                </IonSelect>
              </IonItem>
            </div>

          </div>

          <div className="upload-section-heading second-section">
            <GraduationCap size={21} />
            <div>
              <h2>Academic Details</h2>
              <p>Specify where this material belongs academically.</p>
            </div>
          </div>

          <div className="upload-fields">

            <div className="upload-field">
              <IonItem lines="none" className="upload-input">
                <IonLabel position="stacked">Course Unit Name</IonLabel>
                <IonInput
                  value={courseUnitName}
                  placeholder="e.g. Database Management"
                  onIonChange={(e) =>
                    setCourseUnitName(e.detail.value || '')
                  }
                />
              </IonItem>
            </div>

            <div className="upload-field">
              <IonItem lines="none" className="upload-input">
                <IonLabel position="stacked">Course Unit Code</IonLabel>
                <IonInput
                  value={courseUnitCode}
                  placeholder="e.g. BIT 2101"
                  onIonChange={(e) =>
                    setCourseUnitCode(e.detail.value || '')
                  }
                />
              </IonItem>
            </div>

            <div className="upload-field">
              <IonItem lines="none" className="upload-input">
                <IonLabel position="stacked">Year of Study *</IonLabel>
                <IonSelect
                  value={yearOfStudy}
                  placeholder="Select year"
                  onIonChange={(e) =>
                    setYearOfStudy(Number(e.detail.value))
                  }
                  interface="popover"
                >
                  <IonSelectOption value={1}>Year 1</IonSelectOption>
                  <IonSelectOption value={2}>Year 2</IonSelectOption>
                  <IonSelectOption value={3}>Year 3</IonSelectOption>
                  <IonSelectOption value={4}>Year 4</IonSelectOption>
                  <IonSelectOption value={5}>Year 5</IonSelectOption>
                </IonSelect>
              </IonItem>
            </div>

            <div className="upload-field">
              <IonItem lines="none" className="upload-input">
                <IonLabel position="stacked">Semester *</IonLabel>
                <IonSelect
                  value={semester}
                  placeholder="Select semester"
                  onIonChange={(e) =>
                    setSemester(Number(e.detail.value))
                  }
                  interface="popover"
                >
                  <IonSelectOption value={1}>Semester 1</IonSelectOption>
                  <IonSelectOption value={2}>Semester 2</IonSelectOption>
                </IonSelect>
              </IonItem>
            </div>

            <div className="upload-field full-width">
              <IonItem lines="none" className="upload-input">
                <IonLabel position="stacked">Academic Year</IonLabel>
                <IonInput
                  value={academicYear}
                  placeholder="e.g. 2026/2027"
                  onIonChange={(e) =>
                    setAcademicYear(e.detail.value || '')
                  }
                />
              </IonItem>
            </div>

          </div>

          <div className="upload-section-heading second-section">
            <CalendarDays size={20} />
            <div>
              <h2>Document and Publication</h2>
              <p>Choose the PDF and specify its publication status.</p>
            </div>
          </div>

          <div className="file-upload-area">
            <FileText size={34} />

            <h3>Select PDF Document</h3>
            <p>Choose a PDF file from your computer (maximum 20 MB).</p>

            <label htmlFor="material-file" className="file-select-button">
              <Upload size={17} />
              Choose PDF
            </label>

            <input
              id="material-file"
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />

            {file && (
              <div className="selected-file">
                <FileText size={19} />
                <span>{file.name}</span>
              </div>
            )}
          </div>

          <div className="upload-field status-field">
            <IonItem lines="none" className="upload-input">
              <IonLabel position="stacked">Publication Status</IonLabel>
              <IonSelect
                value={status}
                onIonChange={(e) => setStatus(e.detail.value)}
                interface="popover"
              >
                <IonSelectOption value="draft">
                  Save as Draft
                </IonSelectOption>
                <IonSelectOption value="published">
                  Publish for Students
                </IonSelectOption>
              </IonSelect>
            </IonItem>
          </div>

          {message && (
            <IonText color={error ? 'danger' : 'success'}>
              <p className="upload-message">{message}</p>
            </IonText>
          )}

          <div className="upload-actions">
            <IonButton
              expand="block"
              type="submit"
              disabled={uploading}
            >
              {uploading ? (
                <>
                  <IonSpinner name="crescent" />
                  &nbsp; Uploading...
                </>
              ) : (
                <>
                  <Upload size={18} />
                  &nbsp; Upload Material
                </>
              )}
            </IonButton>
          </div>

        </form>
      </div>
    </AdminLayout>
  );
};

export default UploadMaterial;