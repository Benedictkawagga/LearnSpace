
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  IonButton,
  IonContent,
  IonModal,
  IonSpinner,
  IonText,
} from '@ionic/react';

import { closeOutline } from 'ionicons/icons';
import { IonIcon } from '@ionic/react';

import StudentLayout from '../../layouts/StudentLayout';
import { supabase } from '../../services/supabase';
import './Materials.css';

interface Material {
  id: string;
  title: string;
  programme: string;
  resource_type: string;
  course_unit_name: string | null;
  course_unit_code: string | null;
  year_of_study: number | null;
  semester: number | null;
  academic_year: string | null;
  file_name: string;
  storage_path: string;
  mime_type: string;
  file_size: number | null;
  created_at: string;
}

const Materials: React.FC = () => {
  const [searchParams] = useSearchParams();

  const selectedType = searchParams.get('type') || '';
  const selectedProgramme = searchParams.get('programme') || '';

  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');

  const [previewUrl, setPreviewUrl] = useState('');
  const [selectedMaterial, setSelectedMaterial] =
    useState<Material | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  const resourceTypeMap: Record<string, string> = {
    past_papers: 'past_paper',
    past_paper: 'past_paper',
    lecture_notes: 'lecture_note',
    lecture_note: 'lecture_note',
    innovations: 'innovation',
    innovation: 'innovation',
  };

  const resourceType = resourceTypeMap[selectedType] || '';

  const pageTitle =
    resourceType === 'past_paper'
      ? 'Past Papers'
      : resourceType === 'lecture_note'
        ? 'Lecture Notes'
        : resourceType === 'innovation'
          ? 'Innovation Projects'
          : 'Learning Materials';

  useEffect(() => {
    const fetchMaterials = async () => {
      setLoading(true);
      setError('');

      let query = supabase
        .from('materials')
        .select(
          'id,title,programme,resource_type,course_unit_name,course_unit_code,year_of_study,semester,academic_year,file_name,storage_path,mime_type,file_size,created_at'
        )
        .eq('status', 'published');

      if (resourceType) {
        query = query.eq('resource_type', resourceType);
      }

      if (selectedProgramme && resourceType !== 'innovation') {
        query = query.eq('programme', selectedProgramme);
      }

      const { data, error: fetchError } = await query.order(
        'title',
        { ascending: true }
      );

      if (fetchError) {
        console.error(fetchError);
        setError('Unable to load learning materials. Please try again.');
        setMaterials([]);
      } else {
        setMaterials((data || []) as Material[]);
      }

      setLoading(false);
    };

    void fetchMaterials();
  }, [resourceType, selectedProgramme]);

  const filteredMaterials = useMemo(() => {
    return materials.filter((material) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        material.title.toLowerCase().includes(searchText) ||
        (material.course_unit_name || '').toLowerCase().includes(searchText) ||
        (material.course_unit_code || '').toLowerCase().includes(searchText);

      const matchesYear =
        !selectedYear ||
        String(material.year_of_study) === selectedYear;

      const matchesSemester =
        !selectedSemester ||
        String(material.semester) === selectedSemester;

      return matchesSearch && matchesYear && matchesSemester;
    });
  }, [materials, search, selectedYear, selectedSemester]);

  const years = Array.from(
    new Set(
      materials
        .map((material) => material.year_of_study)
        .filter((year): year is number => year !== null)
    )
  ).sort();

  const semesters = Array.from(
    new Set(
      materials
        .map((material) => material.semester)
        .filter((semester): semester is number => semester !== null)
    )
  ).sort();

  const closePreview = () => {
    setSelectedMaterial(null);
    setPreviewUrl('');
    setPreviewLoading(false);
  };

  const handlePreview = async (material: Material) => {
    setPreviewLoading(true);
    setSelectedMaterial(material);
    setPreviewUrl('');
    setError('');

    const { data, error: urlError } = await supabase.storage
      .from('learning-materials')
      .createSignedUrl(material.storage_path, 300);

    if (urlError) {
      console.error(urlError);
      setError('Unable to open this document. Please try again.');
      setSelectedMaterial(null);
    } else {
      setPreviewUrl(data.signedUrl);
    }

    setPreviewLoading(false);
  };

  return (
    <>
      <StudentLayout title="Learning Materials">
        <div className="materials-container">
          <div className="materials-heading">
            <h1>{pageTitle}</h1>
            <p>
              {selectedProgramme
                ? `Browse published ${pageTitle.toLowerCase()} for ${selectedProgramme}.`
                : 'Browse available learning materials.'}
            </p>
          </div>

          <div className="materials-filters">
            <input
              type="text"
              placeholder="Search by title, course unit name or code..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={selectedYear}
              onChange={(event) => setSelectedYear(event.target.value)}
            >
              <option value="">All Years</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  Year {year}
                </option>
              ))}
            </select>

            <select
              value={selectedSemester}
              onChange={(event) => setSelectedSemester(event.target.value)}
            >
              <option value="">All Semesters</option>
              {semesters.map((semester) => (
                <option key={semester} value={semester}>
                  Semester {semester}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="materials-message">
              <IonSpinner name="crescent" />
              <p>Loading learning materials...</p>
            </div>
          ) : error ? (
            <div className="materials-message">
              <IonText color="danger">{error}</IonText>
            </div>
          ) : filteredMaterials.length === 0 ? (
            <div className="materials-message">
              <h3>No materials found</h3>
              <p>
                There are currently no published materials matching your search.
              </p>
            </div>
          ) : (
            <div className="materials-list">
              <div className="materials-list-heading">
                <h2>Available Materials</h2>
                <span>{filteredMaterials.length} materials</span>
              </div>

              {filteredMaterials.map((material) => (
                <div className="material-item" key={material.id}>
                  <div className="material-details">
                    <h3>{material.title}</h3>

                    <p>
                      {material.course_unit_name || 'General material'}
                      {material.course_unit_code
                        ? ` (${material.course_unit_code})`
                        : ''}
                    </p>

                    <div className="material-meta">
                      <span>{material.programme}</span>

                      {material.year_of_study !== null && (
                        <span>Year {material.year_of_study}</span>
                      )}

                      {material.semester !== null && (
                        <span>Semester {material.semester}</span>
                      )}

                      {material.academic_year && (
                        <span>{material.academic_year}</span>
                      )}
                    </div>
                  </div>

                  <div className="material-actions">
                    <IonButton
                      size="small"
                      onClick={() => void handlePreview(material)}
                    >
                      View PDF
                    </IonButton>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </StudentLayout>

      {/* Full-screen PDF viewer */}
      <IonModal
        isOpen={Boolean(selectedMaterial)}
        onDidDismiss={closePreview}
        className="pdf-fullscreen-modal"
      >
        <IonContent fullscreen>
          {previewLoading ? (
            <div className="materials-message">
              <IonSpinner name="crescent" />
              <p>Opening document...</p>
            </div>
          ) : previewUrl ? (
            <>
              <IonButton
                className="pdf-close-button"
                fill="solid"
                color="dark"
                onClick={closePreview}
              >
                <IonIcon icon={closeOutline} />
              </IonButton>

              <iframe
                src={previewUrl}
                title={selectedMaterial?.title || 'Learning material'}
                className="materials-pdf-frame"
              />
            </>
          ) : (
            <div className="materials-message">
              <p>Unable to display this document.</p>
              <IonButton onClick={closePreview}>
                Return to materials
              </IonButton>
            </div>
          )}
        </IonContent>
      </IonModal>
    </>
  );
};

export default Materials;
