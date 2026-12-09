import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import Header from "../../Components/AdminComponents/Academic Management/Header.jsx";
import ClassInformationToolbar from "../../Components/AdminComponents/Academic Management/Section/ClassInformationToolbar.jsx";
import ChangeTeacherModal from "../../Components/AdminModal/AcademicManagementPage/ChangeTeacherModal.jsx";
import DataTable from "../../Components/DataTable.jsx";
import AddStudentToSectionModal from "../../Components/AdminModal/AcademicManagementPage/AddStudentToSectionModal.jsx";
import PromoteStudentModal from "../../Components/AdminModal/AcademicManagementPage/PromoteStudentModal.jsx";
import RetainStudentModal from "../../Components/AdminModal/AcademicManagementPage/RetainStudentModal.jsx";
import RemoveStudentModal from "../../Components/AdminModal/AcademicManagementPage/RemoveStudentModal.jsx";
import PromotionErrorModal from "../../Components/AdminModal/AcademicManagementPage/ErrorModal.jsx";

import {
  getSchoolYears,
  getAvailableGradeLevels,
} from "../../requests/academicManagementRequests.js";

import {
  getSectionDetails,
  getAdviserTeachers,
  addStudentsToSection,
  promoteStudents,
  retainStudents,
  removeStudentsFromSection,
  changeSectionTeacher,
} from "../../requests/sectionsRequests.js";

const fetchSchoolYearsByStatus = async (status) => {
  const firstPage = await getSchoolYears({ status, page: 1, limit: 100 });
  const years = [...(firstPage.data || [])];
  const totalPages = firstPage.pagination?.totalPages || 1;

  for (let page = 2; page <= totalPages; page += 1) {
    const result = await getSchoolYears({ status, page, limit: 100 });

    years.push(...(result.data || []));
  }

  return years;
};

const NAV_ITEMS = [
  { name: "Students", path: "/admin/academic" },
  { name: "Teachers", path: "/admin/academic/teachers" },
  { name: "Parents", path: "/admin/academic/parents" },
  { name: "Section", path: "/admin/academic/section" },
  { name: "Schedules", path: "/admin/academic/schedules" },
  { name: "Grade Levels", path: "/admin/academic/grade-levels" },
  { name: "School Years", path: "/admin/academic/school-years" },
];

const SectionInformation = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const level = searchParams.get("level") || "Section";
  const sectionId = searchParams.get("section_id");

  const [sectionData, setSectionData] = useState(null);
  const [gradeLevels, setGradeLevels] = useState([]);

  const [loading, setLoading] = useState(true);

  const [isChangeTeacherOpen, setIsChangeTeacherOpen] = useState(false);
  const [savingTeacher, setSavingTeacher] = useState(false);

  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);

  const [isPromoteStudentOpen, setIsPromoteStudentOpen] = useState(false);
  const [isPromotionErrorOpen, setIsPromotionErrorOpen] = useState(false);
  const [promotionErrorMessage, setPromotionErrorMessage] = useState("");

  const [isRetainStudentOpen, setIsRetainStudentOpen] = useState(false);
  const [isRetainErrorOpen, setIsRetainErrorOpen] = useState(false);
  const [retainErrorMessage, setRetainErrorMessage] = useState("");

  const [isRemoveStudentOpen, setIsRemoveStudentOpen] = useState(false);
  const [removeStudentTarget, setRemoveStudentTarget] = useState(null);
  const [removingStudent, setRemovingStudent] = useState(false);

  const [searchValue, setSearchValue] = useState("");
  const [search, setSearch] = useState("");

  const [selectedStudentIds, setSelectedStudentIds] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const loadSection = async () => {
    const id = Number(sectionId);

    if (!Number.isInteger(id) || id <= 0) {
      console.error("Invalid section ID:", sectionId);
      return;
    }

    try {
      setLoading(true);

      const result = await getSectionDetails(id);

      setSectionData(result.data);
    } catch (error) {
      console.error("Failed to load section details:", error);
    } finally {
      setLoading(false);
    }
  };
  const loadTeachers = async () => {
    try {
      const result = await getAdviserTeachers();

      setTeachers(result.data || []);
    } catch (error) {
      console.error("Failed to load adviser teachers:", error);
    }
  };

  const loadTargetGradeLevels = async () => {
    try {
      const [activeYears, draftYears] = await Promise.all([
        fetchSchoolYearsByStatus("active"),
        fetchSchoolYearsByStatus("draft"),
      ]);

      const placementsByYear = await Promise.all(
        [...activeYears, ...draftYears].map(async (year) => {
          const yearGradeLevels = await getAvailableGradeLevels(
            year.school_year_id,
          );

          return (yearGradeLevels || []).map((item) => ({
            ...item,
            school_year_id: year.school_year_id,
            start_date: year.start_date,
            end_date: year.end_date,
            sy_status: year.sy_status,
          }));
        }),
      );

      setGradeLevels(placementsByYear.flat());
    } catch (error) {
      console.error("Failed to load target grade levels:", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSection();
    loadTargetGradeLevels();
    loadTeachers();
  }, [sectionId]);

  const section = sectionData?.section;
  const enrollments = sectionData?.enrollments || [];

  const teacher = section ? `${section.first_name} ${section.last_name}` : "";

  /*
   * Search the students already assigned
   * to this section.
   */
  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) {
      return enrollments;
    }

    return enrollments.filter((student) => {
      return [
        student.stu_num,
        student.stu_id,
        student.lrn,
        student.enr_status,
        student.date_enrolled,
      ].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(term),
      );
    });
  }, [enrollments, search]);

  const handleChangeTeacher = async (teacherId) => {
    try {
      setSavingTeacher(true);
      await changeSectionTeacher(Number(sectionId), Number(teacherId));

      setIsChangeTeacherOpen(false);

      await loadSection();
    } catch (error) {
      console.error("Failed to change teacher:", error);
    } finally {
      setSavingTeacher(false);
    }
  };

  const handleRemoveStudent = (student) => {
    setRemoveStudentTarget(student);
    setIsRemoveStudentOpen(true);
  };

  const handleConfirmRemoveStudent = async () => {
    if (!removeStudentTarget) return;

    try {
      setRemovingStudent(true);

      await removeStudentsFromSection(Number(sectionId), [
        Number(removeStudentTarget.stu_id),
      ]);

      setSelectedStudentIds((current) =>
        current.filter(
          (id) => Number(id) !== Number(removeStudentTarget.stu_id),
        ),
      );

      setIsRemoveStudentOpen(false);
      setRemoveStudentTarget(null);

      await loadSection();
    } catch (error) {
      console.error("Failed to remove student:", error);
    } finally {
      setRemovingStudent(false);
    }
  };

  const handleGoBack = () => {
    navigate(
      `/admin/academic/sectionclass?level=${encodeURIComponent(
        level,
      )}&sy_grade_level_id=${section?.sy_grade_level_id ?? ""}`,
    );
  };

  const handleAddStudents = async (studentIds) => {
    try {
      await addStudentsToSection(Number(sectionId), studentIds);

      setIsAddStudentOpen(false);

      await loadSection();
    } catch (error) {
      console.error("Failed to add students:", error);
    }
  };

  const handlePromoteStudents = async (targetSyGradeLevelId) => {
    try {
      await promoteStudents(selectedStudentIds, targetSyGradeLevelId);

      setIsPromoteStudentOpen(false);
      setSelectedStudentIds([]);

      await loadSection();
    } catch (error) {
      console.error("Failed to promote students:", error);

      const message =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "An unexpected error occurred while promoting students.";

      setPromotionErrorMessage(message);
      setIsPromotionErrorOpen(true);
    }
  };

  const handlePromoteButton = () => {
    if (selectedStudentIds.length === 0) {
      return;
    }

    setIsPromoteStudentOpen(true);
  };

  const handleRetainStudents = async (targetSyGradeLevelId) => {
    try {
      await retainStudents(selectedStudentIds, targetSyGradeLevelId);

      setIsRetainStudentOpen(false);
      setSelectedStudentIds([]);

      await loadSection();
    } catch (error) {
      console.error("Failed to retain students:", error);

      const message =
        error.response?.data?.message ||
        error.message ||
        "An unexpected error occurred while retaining students.";

      setRetainErrorMessage(message);
      setIsRetainErrorOpen(true);
    }
  };

  const handleRetainButton = () => {
    if (selectedStudentIds.length === 0) {
      return;
    }

    setIsRetainStudentOpen(true);
  };

  const handleSelectedStudentIds = (ids) => {
    setSelectedStudentIds(ids.map(Number));
  };

  const columns = [
    {
      accessorKey: "stu_num",
      header: "STUDENT NO.",
    },
    { accessorKey: "last_name", header: "LAST NAME" },
    { accessorKey: "first_name", header: "FIRST NAME" },
    {
      id: "actions",
      header: "Action",
      cell: ({ row }) => (
        <button
          type="button"
          onClick={() => handleRemoveStudent(row.original)}
          className="rounded-full border  px-3 py-1.5 text-xs text-egg bg-reject hover:bg-reject/80"
        >
          Remove
        </button>
      ),
    },
  ];

  return (
    <div className="flex min-h-0 flex-1 cursor-default flex-col gap-2 bg-egg font-[Poppins]">
      <Header navItems={NAV_ITEMS} />

      <div className="flex min-h-0 flex-1 flex-col gap-4 px-4 pt-4">
        <ClassInformationToolbar
          teacher={teacher}
          onChangeTeacher={() => setIsChangeTeacherOpen(true)}
          onGoBack={handleGoBack}
          onPromoteStudent={handlePromoteButton}
          onRetainStudent={handleRetainButton}
          onAddStudent={() => setIsAddStudentOpen(true)}
          hasSelectedStudents={selectedStudentIds.length > 0}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          onSearch={() => setSearch(searchValue)}
        />

        <DataTable
          data={filteredStudents}
          columns={columns}
          loading={loading}
          emptyMessage="No students enrolled in this section."
          enableRowSelection
          getRowId={(row) => String(row.stu_id)}
          selectedRowIds={selectedStudentIds}
          onSelectedRowIdsChange={handleSelectedStudentIds}
        />
      </div>

      {/* Change Teacher */}
      {isChangeTeacherOpen && (
        <ChangeTeacherModal
          teachers={teachers}
          currentTeacherId={section?.adviser_teacher_id}
          onCancel={() => setIsChangeTeacherOpen(false)}
          onChange={handleChangeTeacher}
          saving={savingTeacher}
        />
      )}

      {/* Add Student */}
      <AddStudentToSectionModal
        isOpen={isAddStudentOpen}
        onClose={() => setIsAddStudentOpen(false)}
        sectionId={sectionId}
        onAdd={handleAddStudents}
      />

      <RemoveStudentModal
        isOpen={isRemoveStudentOpen}
        student={removeStudentTarget}
        onCancel={() => {
          if (removingStudent) return;

          setIsRemoveStudentOpen(false);
          setRemoveStudentTarget(null);
        }}
        onConfirm={handleConfirmRemoveStudent}
        loading={removingStudent}
      />

      {/* Promote Student */}
      {isPromoteStudentOpen && (
        <PromoteStudentModal
          isOpen={isPromoteStudentOpen}
          onClose={() => setIsPromoteStudentOpen(false)}
          selectedStudentIds={selectedStudentIds}
          gradeLevels={gradeLevels}
          currentSyGradeLevelId={section?.sy_grade_level_id}
          currentGradeLevelName={section?.grade_level_name}
          currentGradeLevelOrder={section?.grade_level_order}
          onPromote={handlePromoteStudents}
        />
      )}
      <PromotionErrorModal
        isOpen={isPromotionErrorOpen}
        errorMessage={promotionErrorMessage}
        onClose={() => {
          setIsPromotionErrorOpen(false);
          setPromotionErrorMessage("");
        }}
      />

      {/* Retain Student */}
      {isRetainStudentOpen && (
        <RetainStudentModal
          isOpen={isRetainStudentOpen}
          onClose={() => setIsRetainStudentOpen(false)}
          selectedStudentIds={selectedStudentIds}
          gradeLevels={gradeLevels}
          currentSyGradeLevelId={section?.sy_grade_level_id}
          currentGradeLevelId={section?.grade_level_id}
          currentGradeLevelName={section?.grade_level_name}
          onRetain={handleRetainStudents}
        />
      )}
      <PromotionErrorModal
        isOpen={isRetainErrorOpen}
        title="Retention Failed"
        description="Unable to retain the selected student(s)."
        errorMessage={retainErrorMessage}
        onClose={() => {
          setIsRetainErrorOpen(false);
          setRetainErrorMessage("");
        }}
      />
    </div>
  );
};

export default SectionInformation;
