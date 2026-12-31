import { useEffect, useMemo, useState } from 'react';

import {
  IonButton,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonText,
  IonModal,
  IonInput,
  IonItem,
  IonLabel,
  IonPopover,
} from '@ionic/react';

import {
  Search,
  FileText,
  RefreshCw,
  Trash2,
  MoreVertical,
Eye,
Pencil,
EyeOff,
} from 'lucide-react';

import AdminLayout from '../../layouts/AdminLayout';
import { supabase } from '../../services/supabase';

import './ManageMaterials.css';


interface Material {
  id: string;
  title: string;
  programme: string;
  resource_type: string;
  course_unit_name: string | null;
  course_unit_code: string | null;
  year_of_study: number;
  semester: number;
  academic_year: string | null;
  storage_path: string;
  status: string;
  created_at: string;
}

const ManageMaterials: React.FC = () => {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const [search, setSearch] = useState('');
  const [programmeFilter, setProgrammeFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);
const [savingEdit, setSavingEdit] = useState(false);

  const fetchMaterials = async () => {
    setLoading(true);
    setErrorMessage('');

    const { data, error } = await supabase
      .from('materials')
      .select(`
        id,
        title,
        programme,
        resource_type,
        course_unit_name,
        course_unit_code,
        year_of_study,
        semester,
        academic_year,
        storage_path,
        status,
        created_at
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching materials:', error);
      setErrorMessage('Unable to load learning materials. Please try again.');
      setMaterials([]);
    } else {
      setMaterials((data ?? []) as Material[]);
    }

    setLoading(false);
  };

  useEffect(() => {
    void fetchMaterials();
  }, []);

  const filteredMaterials = useMemo(() => {
    return materials.filter((material) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        material.title.toLowerCase().includes(searchText) ||
        (material.course_unit_name ?? '').toLowerCase().includes(searchText) ||
        (material.course_unit_code ?? '').toLowerCase().includes(searchText);

      const matchesProgramme =
        programmeFilter === 'all' ||
        material.programme === programmeFilter;

      const matchesType =
        typeFilter === 'all' ||
        material.resource_type === typeFilter;

      const matchesStatus =
        statusFilter === 'all' ||
        material.status === statusFilter;

      return (
        matchesSearch &&
        matchesProgramme &&
        matchesType &&
        matchesStatus
      );
    });
  }, [materials, search, programmeFilter, typeFilter, statusFilter]);

  const formatResourceType = (type: string) => {
    switch (type) {
      case 'past_paper':
        return 'Past Paper';
      case 'lecture_note':
        return 'Lecture Note';
      case 'innovation':
        return 'Innovation';
      default:
        return type;
    }
  };

  const handleSaveEdit = async () => {
  if (!editingMaterial) return;

  setSavingEdit(true);

  const { error } = await supabase
    .from('materials')
    .update({
      title: editingMaterial.title,
      programme: editingMaterial.programme,
      resource_type: editingMaterial.resource_type,
      course_unit_name: editingMaterial.course_unit_name,
      course_unit_code: editingMaterial.course_unit_code,
      year_of_study: editingMaterial.year_of_study,
      semester: editingMaterial.semester,
      academic_year: editingMaterial.academic_year,
    })
    .eq('id', editingMaterial.id);

  setSavingEdit(false);

  if (error) {
    console.error('Material update error:', error);
    window.alert('Unable to update material. Please try again.');
    return;
  }

  setEditingMaterial(null);
  window.alert('Material information updated successfully.');

  await fetchMaterials();
};


const handleViewMaterial = async (material: Material) => {
  const previewWindow = window.open('about:blank', '_blank');

  if (!previewWindow) {
    window.alert('Please allow pop-ups to view this material.');
    return;
  }

  const { data, error } = await supabase.storage
    .from('learning-materials')
    .createSignedUrl(material.storage_path, 300);

  if (error || !data?.signedUrl) {
    previewWindow.close();
    console.error('Material viewing error:', error);
    window.alert('Unable to open this material. Please try again.');
    return;
  }

  previewWindow.location.href = data.signedUrl;
};

  const handleStatusChange = async (material: Material) => {
    const newStatus =
      material.status === 'published' ? 'draft' : 'published';

    const { error } = await supabase
      .from('materials')
      .update({
        status: newStatus,
        published_at: newStatus === 'published'
          ? new Date().toISOString()
          : null,
      })
      .eq('id', material.id);

    if (error) {
      console.error('Status update error:', error);
      window.alert('Unable to update publication status.');
      return;
    }

    await fetchMaterials();
  };

  const handleDelete = async (material: Material) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${material.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    const { error: databaseError } = await supabase
      .from('materials')
      .delete()
      .eq('id', material.id);

    if (databaseError) {
      console.error('Delete error:', databaseError);
      window.alert('Unable to delete this material.');
      return;
    }

    const { error: storageError } = await supabase.storage
      .from('learning-materials')
      .remove([material.storage_path]);

    if (storageError) {
      console.error('Storage deletion error:', storageError);
      window.alert(
        'The material record was deleted, but its PDF could not be removed from storage.'
      );
    } else {
      window.alert('Material deleted successfully.');
    }

    await fetchMaterials();
  };

  return (
    <AdminLayout title="Manage Materials">
      <div className="manage-page">

        <div className="manage-heading">
          <div>
            <h1>Learning Materials</h1>
            <p>View, search and manage resources uploaded to LearnSpace.</p>
          </div>

          <IonButton
            fill="outline"
            onClick={() => void fetchMaterials()}
            disabled={loading}
          >
            <RefreshCw size={17} />
            &nbsp; Refresh
          </IonButton>
        </div>

        <div className="manage-summary">
          <div>
            <span>Total Materials</span>
            <strong>{materials.length}</strong>
          </div>

          <div>
            <span>Published</span>
            <strong>
              {materials.filter((item) => item.status === 'published').length}
            </strong>
          </div>

          <div>
            <span>Drafts</span>
            <strong>
              {materials.filter((item) => item.status === 'draft').length}
            </strong>
          </div>
        </div>

        <div className="manage-filters">
          <div className="manage-search">
            <Search size={18} />
            <IonSearchbar
              value={search}
              placeholder="Search by title or course unit..."
              onIonInput={(e) => setSearch(e.detail.value ?? '')}
              debounce={200}
            />
          </div>

          <IonSelect
            value={programmeFilter}
            placeholder="Programme"
            interface="popover"
            onIonChange={(e) => setProgrammeFilter(e.detail.value)}
          >
            <IonSelectOption value="all">All Programmes</IonSelectOption>
            <IonSelectOption value="BSTAT">BSTAT</IonSelectOption>
            <IonSelectOption value="BSAS">BSAS</IonSelectOption>
            <IonSelectOption value="BPS">BPS</IonSelectOption>
            <IonSelectOption value="QE">QE</IonSelectOption>
          </IonSelect>

          <IonSelect
            value={typeFilter}
            placeholder="Resource Type"
            interface="popover"
            onIonChange={(e) => setTypeFilter(e.detail.value)}
          >
            <IonSelectOption value="all">All Types</IonSelectOption>
            <IonSelectOption value="past_paper">Past Papers</IonSelectOption>
            <IonSelectOption value="lecture_note">Lecture Notes</IonSelectOption>
            <IonSelectOption value="innovation">Innovations</IonSelectOption>
          </IonSelect>

          <IonSelect
            value={statusFilter}
            placeholder="Status"
            interface="popover"
            onIonChange={(e) => setStatusFilter(e.detail.value)}
          >
            <IonSelectOption value="all">All Statuses</IonSelectOption>
            <IonSelectOption value="published">Published</IonSelectOption>
            <IonSelectOption value="draft">Drafts</IonSelectOption>
          </IonSelect>
        </div>

        {loading ? (
          <div className="manage-loading">
            <IonSpinner name="crescent" />
            <p>Loading learning materials...</p>
          </div>
        ) : errorMessage ? (
          <IonText color="danger">
            <p>{errorMessage}</p>
          </IonText>
        ) : filteredMaterials.length === 0 ? (
          <div className="manage-empty">
            <FileText size={38} />
            <h3>No materials found</h3>
            <p>
              There are no materials matching your search or filters.
            </p>
          </div>
        ) : (
          <div className="materials-table-wrapper">
            <table className="materials-table">
              <thead>
                <tr>
                  <th>Material</th>
                  <th>Programme</th>
                  <th>Academic Details</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Date Uploaded</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredMaterials.map((material) => (
                  <tr key={material.id}>
                    <td>
                      <strong>{material.title}</strong>
                      <small>
                        {material.course_unit_code || 'No course code'}
                      </small>
                    </td>

                    <td>{material.programme}</td>

                    <td>
                      <span>Year {material.year_of_study}</span>
                      <small>Semester {material.semester}</small>
                      {material.academic_year && (
                        <small>{material.academic_year}</small>
                      )}
                    </td>

                    <td>{formatResourceType(material.resource_type)}</td>

                    <td>
                      <span className={`material-status ${material.status}`}>
                        {material.status === 'published'
                          ? 'Published'
                          : 'Draft'}
                      </span>
                    </td>

                    <td>
                      {new Date(material.created_at).toLocaleDateString()}
                    </td>

                  
<td>
  <IonButton
    id={`material-actions-${material.id}`}
    fill="clear"
    color="medium"
  >
    <MoreVertical size={20} />
  </IonButton>

  <IonPopover
    trigger={`material-actions-${material.id}`}
    triggerAction="click"
    dismissOnSelect={true}
    side="bottom"
    alignment="end"
  >
    <div className="material-action-menu">

      <IonButton
        fill="clear"
        expand="block"
        onClick={() => void handleViewMaterial(material)}
      >
        <Eye size={17} />
        View Material
      </IonButton>

      <IonButton
        fill="clear"
        expand="block"
        onClick={() => setEditingMaterial({ ...material })}
      >
        <Pencil size={17} />
        Edit Details
      </IonButton>

      <IonButton
        fill="clear"
        expand="block"
        color={material.status === 'published' ? 'medium' : 'success'}
        onClick={() => void handleStatusChange(material)}
      >
        {material.status === 'published' ? (
          <EyeOff size={17} />
        ) : (
          <Eye size={17} />
        )}
        {material.status === 'published' ? 'Unpublish' : 'Publish'}
      </IonButton>

      <IonButton
        fill="clear"
        expand="block"
        color="danger"
        onClick={() => void handleDelete(material)}
      >
        <Trash2 size={17} />
        Delete Material
      </IonButton>

    </div>
  </IonPopover>
</td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && (
          <p className="manage-results">
            Showing {filteredMaterials.length} of {materials.length} materials
          </p>
        )}

      </div>

     <IonModal
  isOpen={editingMaterial !== null}
  onDidDismiss={() => setEditingMaterial(null)}
  className="edit-material-modal-container"
>
  <div className="edit-material-modal">

    <div className="edit-modal-header">
      <div>
        <h2>Edit Learning Material</h2>
        <p>Update resource details and academic information.</p>
      </div>

      <button
        className="edit-close-button"
        onClick={() => setEditingMaterial(null)}
        type="button"
      >
        ×
      </button>
    </div>

    {editingMaterial && (
      <>
        <div className="edit-modal-body">

          <div className="edit-section-heading">
            <h3>Resource Information</h3>
            <p>Basic details about the learning material.</p>
          </div>

          <div className="edit-form-grid">

            <div className="edit-field full-width">
              <label>Material Title</label>
              <IonInput
                value={editingMaterial.title}
                onIonInput={(e) =>
                  setEditingMaterial({
                    ...editingMaterial,
                    title: e.detail.value ?? '',
                  })
                }
                placeholder="Enter material title"
              />
            </div>

            <div className="edit-field">
              <label>Programme</label>
              <IonSelect
                value={editingMaterial.programme}
                interface="popover"
                onIonChange={(e) =>
                  setEditingMaterial({
                    ...editingMaterial,
                    programme: e.detail.value,
                  })
                }
              >
                <IonSelectOption value="BSTAT">BSTAT</IonSelectOption>
                <IonSelectOption value="BSAS">BSAS</IonSelectOption>
                <IonSelectOption value="BPS">BPS</IonSelectOption>
                <IonSelectOption value="QE">QE</IonSelectOption>
              </IonSelect>
            </div>

            <div className="edit-field">
              <label>Resource Type</label>
              <IonSelect
                value={editingMaterial.resource_type}
                interface="popover"
                onIonChange={(e) =>
                  setEditingMaterial({
                    ...editingMaterial,
                    resource_type: e.detail.value,
                  })
                }
              >
                <IonSelectOption value="past_paper">Past Paper</IonSelectOption>
                <IonSelectOption value="lecture_note">Lecture Note</IonSelectOption>
                <IonSelectOption value="innovation">Innovation</IonSelectOption>
              </IonSelect>
            </div>

          </div>

          <div className="edit-section-heading">
            <h3>Academic Information</h3>
            <p>Specify the course unit and academic period.</p>
          </div>

          <div className="edit-form-grid">

            <div className="edit-field">
              <label>Course Unit Name</label>
              <IonInput
                value={editingMaterial.course_unit_name ?? ''}
                placeholder="Enter course unit"
                onIonInput={(e) =>
                  setEditingMaterial({
                    ...editingMaterial,
                    course_unit_name: e.detail.value ?? '',
                  })
                }
              />
            </div>

            <div className="edit-field">
              <label>Course Unit Code</label>
              <IonInput
                value={editingMaterial.course_unit_code ?? ''}
                placeholder="e.g. BIT 2101"
                onIonInput={(e) =>
                  setEditingMaterial({
                    ...editingMaterial,
                    course_unit_code: e.detail.value ?? '',
                  })
                }
              />
            </div>

            <div className="edit-field">
              <label>Year of Study</label>
              <IonSelect
                value={editingMaterial.year_of_study}
                interface="popover"
                onIonChange={(e) =>
                  setEditingMaterial({
                    ...editingMaterial,
                    year_of_study: Number(e.detail.value),
                  })
                }
              >
                {[1, 2, 3, 4, 5].map((year) => (
                  <IonSelectOption key={year} value={year}>
                    Year {year}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </div>

            <div className="edit-field">
              <label>Semester</label>
              <IonSelect
                value={editingMaterial.semester}
                interface="popover"
                onIonChange={(e) =>
                  setEditingMaterial({
                    ...editingMaterial,
                    semester: Number(e.detail.value),
                  })
                }
              >
                <IonSelectOption value={1}>Semester 1</IonSelectOption>
                <IonSelectOption value={2}>Semester 2</IonSelectOption>
              </IonSelect>
            </div>

            <div className="edit-field full-width">
              <label>Academic Year</label>
              <IonInput
                value={editingMaterial.academic_year ?? ''}
                placeholder="e.g. 2026/2027"
                onIonInput={(e) =>
                  setEditingMaterial({
                    ...editingMaterial,
                    academic_year: e.detail.value ?? '',
                  })
                }
              />
            </div>

          </div>
        </div>

        <div className="edit-modal-footer">
          <IonButton
            fill="outline"
            color="medium"
            onClick={() => setEditingMaterial(null)}
          >
            Cancel
          </IonButton>

          <IonButton
            onClick={() => void handleSaveEdit()}
            disabled={savingEdit}
          >
            {savingEdit ? 'Saving...' : 'Save Changes'}
          </IonButton>
        </div>
      </>
    )}
  </div>
</IonModal>

    </AdminLayout>
  );
};

export default ManageMaterials;