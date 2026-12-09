import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SettingHeader from "../Components/AdminComponents/Settings/SettingHeader.jsx";

import {
  getAllSubjects,
  createSubject,
  renameSubject,
  removeSubject,
} from "../requests/settingsRequests.js";
import { Pencil, Loader2 } from "lucide-react";
import AdminPageSkeleton from "../Components/AdminPageSkeleton.jsx";

const AdminSubjects = () => {
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [subjectName, setSubjectName] = useState("");

  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [removingSubject, setRemovingSubject] = useState(null);
  const [savingSubject, setSavingSubject] = useState(false);
  const [removingLoading, setRemovingLoading] = useState(false);

  const loadSubjects = async () => {
    try {
      setLoading(true);

      const data = await getAllSubjects();

      setSubjects(data);
    } catch (error) {
      console.error("Failed to load subjects:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = window.setTimeout(() => {
      loadSubjects();
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const openAddModal = () => {
    setEditingSubject(null);
    setSubjectName("");
    setShowModal(true);
  };

  const openRenameModal = (subject) => {
    setEditingSubject(subject);
    setSubjectName(subject.subject_name);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingSubject(null);
    setSubjectName("");
  };

  const openRemoveModal = (subject) => {
    setRemovingSubject(subject);
    setShowRemoveModal(true);
  };

  const closeRemoveModal = () => {
    setShowRemoveModal(false);
    setRemovingSubject(null);
  };

  const handleRemoveSubject = async () => {
    if (!removingSubject || removingLoading) return;

    try {
      setRemovingLoading(true);

      await removeSubject(removingSubject.subject_id);

      await loadSubjects();

      closeRemoveModal();
    } catch (error) {
      console.error("Failed to remove subject:", error);

      alert(error.response?.data?.message || "Failed to remove subject.");
    } finally {
      setRemovingLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = subjectName.trim();

    if (!name || savingSubject) return;

    try {
      setSavingSubject(true);

      if (editingSubject) {
        await renameSubject(editingSubject.subject_id, {
          subject_name: name,
        });
      } else {
        await createSubject({
          subject_name: name,
        });
      }

      await loadSubjects();
      closeModal();
    } catch (error) {
      console.error("Failed to save subject:", error);

      alert(error.response?.data?.message || "Failed to save subject.");
    } finally {
      setSavingSubject(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 cursor-default flex-col gap-6 font-[Poppins]">
      <SettingHeader />

      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-1 pb-4">
        <section className="shrink-0 overflow-hidden rounded-2xl bg-bone p-4 shadow-sm ring-1 ring-parent-accent/10 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <span className="font-[PoppinsBold] text-xs uppercase tracking-[0.2em] text-parent-green/70 sm:text-xs sm:tracking-[0.25em]">
                Academic Settings
              </span>
              <h1 className="mt-3 wrap-break-words font-[SuperJoyful] text-2xl leading-tight text-parent-green xs:text-3xl sm:text-4xl">
                Subjects
              </h1>
              <p className="mt-3 max-w-xl text-xs leading-relaxed text-parent-green/75 sm:text-sm">
                Manage the master subjects used throughout the academic system.
              </p>
            </div>
            <button
              type="button"
              onClick={openAddModal}
              className="shrink-0 rounded-xl bg-parent-green/90 px-4 py-2 text-xs font-[PoppinsBold] text-white transition hover:bg-parent-accent"
            >
              + Add Subject
            </button>
          </div>
        </section>

        {loading ? (
          <AdminPageSkeleton variant="card-grid" count={4} />
        ) : subjects.length === 0 ? (
          <div className="rounded-2xl border border-parent-accent/20 bg-bone p-8 text-center text-sm text-gray-500">
            No subjects found.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {subjects.map((subject) => (
              <div
                key={subject.subject_id}
                className="flex min-h-36 flex-col justify-between rounded-2xl border border-parent-accent/20 bg-bone p-4 shadow-[0_2px_4px_rgba(0,0,0,0.12)] sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <h2 className="min-w-0 truncate font-[PoppinsBold] text-sm text-parent-green sm:text-base">
                    {subject.subject_name}
                  </h2>

                  <button
                    type="button"
                    onClick={() => openRenameModal(subject)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-parent-green"
                    title="Rename subject"
                  >
                    <Pencil size={15} />
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/admin/settings/subjects/${subject.subject_id}/skills`,
                      )
                    }
                    className="w-full whitespace-nowrap rounded-2xl bg-parent-green px-2 py-1.5 text-xs text-egg hover:opacity-75 sm:px-3 sm:text-sm"
                  >
                    Manage Skills
                  </button>
                  <button
                    type="button"
                    onClick={() => openRemoveModal(subject)}
                    className="shrink-0 whitespace-nowrap rounded-2xl bg-reject px-2 py-1.5 text-xs text-egg hover:opacity-75 sm:px-3 sm:text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md rounded-2xl bg-bone p-6 shadow-lg"
          >
            <h2 className="font-[PoppinsBold] text-base text-parent-green">
              {editingSubject ? "Rename Subject" : "Add New Subject"}
            </h2>

            <div className="mt-5">
              <label className="text-xs text-gray-500">Subject Name</label>

              <input
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                placeholder="Enter subject name"
                autoFocus
                className="mt-2 h-10 w-full rounded-xl border border-parent-accent/25 bg-bone px-3 text-xs text-gray-700 outline-none focus:border-parent-green"
              />
            </div>

            <div className="mt-6 flex gap-2">
              <button
                type="button"
                onClick={closeModal}
                disabled={savingSubject}
                className="h-9 flex-1 rounded-full border border-parent-accent/25 text-xs text-gray-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={!subjectName.trim() || savingSubject}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-parent-green text-xs text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {savingSubject && <Loader2 size={13} className="animate-spin" />}
                {savingSubject
                  ? editingSubject
                    ? "Saving..."
                    : "Adding..."
                  : editingSubject
                    ? "Save"
                    : "Add"}
              </button>
            </div>
          </form>
        </div>
      )}
      {showRemoveModal && removingSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4">
          <div className="w-full max-w-md rounded-2xl bg-bone p-6 shadow-lg">
            <h2 className="font-[PoppinsBold] text-base text-reject">
              Remove Subject
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-600">
              Are you sure you want to remove{" "}
              <span className="font-[PoppinsBold] text-gray-700">
                "{removingSubject.subject_name}"
              </span>
              ?
            </p>

            <p className="mt-2 text-xs leading-5 text-gray-500">
              This subject will be archived and will no longer appear in the
              active master subject list.
            </p>

            <div className="mt-6 flex gap-2">
              <button
                type="button"
                onClick={closeRemoveModal}
                disabled={removingLoading}
                className="h-9 flex-1 rounded-full border border-parent-accent/25 text-xs text-gray-500 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleRemoveSubject}
                disabled={removingLoading}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-reject text-xs text-white transition hover:opacity-75 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {removingLoading && <Loader2 size={13} className="animate-spin" />}
                {removingLoading ? "Removing..." : "Remove"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSubjects;
