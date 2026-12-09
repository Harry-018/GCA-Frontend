import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import Header from "../../Components/AdminComponents/Academic Management/Header";
import AddSkillModal from "../../Components/AdminComponents/Academic Management/GradeLevel/AddSkillModal";
import RemoveSkillModal from "../../Components/AdminComponents/Academic Management/GradeLevel/RemoveSkillModal";
import DataTable from "../../Components/DataTable";

import {
  getSkillsByGradeLevelSubject,
  getAvailableSkillsByGradeLevelSubject,
  assignSkillsToGradeLevelSubject,
  archiveSkill,
  restoreSkill,
} from "../../requests/academicManagementRequests";

const NAV_ITEMS = [
  { name: "Students", path: "/admin/academic" },
  { name: "Teachers", path: "/admin/academic/teachers" },
  { name: "Parents", path: "/admin/academic/parents" },
  { name: "Section", path: "/admin/academic/section" },
  { name: "Schedules", path: "/admin/academic/schedules" },
  { name: "Grade Levels", path: "/admin/academic/grade-levels" },
  { name: "School Years", path: "/admin/academic/school-years" },
];

const SCHOOL_YEAR = "2026 - 2027";

const Skills = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const syGradeLevelId = searchParams.get("sy_grade_level_id");
  const syGradeLevelSubjectId = searchParams.get("sy_gradelevel_subject_id");
  const level = searchParams.get("level") || "Grade Level";
  const subject = searchParams.get("subject") || "Subject";
  const [skills, setSkills] = useState([]);
  const [availableSkills, setAvailableSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedSkillIds, setSelectedSkillIds] = useState([]);

  const [isRemoveOpen, setIsRemoveOpen] = useState(false);
  const [removeTarget, setRemoveTarget] = useState(null);
  const [savingAssign, setSavingAssign] = useState(false);
  const [savingRemove, setSavingRemove] = useState(false);
  const [restoringId, setRestoringId] = useState(null);
  const loadSkills = async () => {
    if (!syGradeLevelSubjectId) return;
    try {
      setLoading(true);
      const [assigned, available] = await Promise.all([
        getSkillsByGradeLevelSubject(Number(syGradeLevelSubjectId)),
        getAvailableSkillsByGradeLevelSubject(Number(syGradeLevelSubjectId)),
      ]);
      setSkills(assigned);
      setAvailableSkills(available);
    } catch (error) {
      console.error("Failed to load skills:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadSkills();
  }, [syGradeLevelSubjectId]);
  const handleSkillToggle = (skillId) => {
    setSelectedSkillIds((current) =>
      current.includes(skillId)
        ? current.filter((id) => id !== skillId)
        : [...current, skillId],
    );
  };
  const handleAssign = async () => {
    if (selectedSkillIds.length === 0 || !syGradeLevelSubjectId || savingAssign) {
      return;
    }
    try {
      setSavingAssign(true);
      await assignSkillsToGradeLevelSubject(
        Number(syGradeLevelSubjectId),
        selectedSkillIds,
      );
      setIsAddOpen(false);
      setSelectedSkillIds([]);
      await loadSkills();
    } catch (error) {
      console.error("Failed to assign skills:", error);
    } finally {
      setSavingAssign(false);
    }
  };

  const handleRemove = (skill) => {
    setRemoveTarget(skill);
    setIsRemoveOpen(true);
  };
  const confirmRemove = async () => {
    if (!removeTarget || !syGradeLevelSubjectId || savingRemove) {
      return;
    }

    try {
      setSavingRemove(true);

      await archiveSkill(
        Number(syGradeLevelSubjectId),
        Number(removeTarget.skill_id),
      );

      setIsRemoveOpen(false);
      setRemoveTarget(null);

      await loadSkills();
    } catch (error) {
      console.error("Failed to archive skill:", error);
      console.error("RESPONSE:", error.response?.data);
    } finally {
      setSavingRemove(false);
    }
  };
  const handleRestore = async (skill) => {
    if (!syGradeLevelSubjectId || restoringId !== null) return;

    try {
      setRestoringId(Number(skill.skill_id));

      await restoreSkill(Number(syGradeLevelSubjectId), Number(skill.skill_id));

      await loadSkills();
    } catch (error) {
      console.error("RESTORE REQUEST FAILED:", error);
      console.error("RESPONSE:", error.response?.data);
    } finally {
      setRestoringId(null);
    }
  };

  const columns = [
    {
      accessorKey: "skill_name",
      header: "Skill",
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => row.original.description || "—",
    },
    {
      accessorKey: "skill_status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original.skill_status;

        return (
          <span
            className={`rounded-full px-3 py-1 text-xs  text-[11px] lg:text-xs xl:text-sm ${
              status === "active"
                ? "bg-swamp-lite text-lime-dark"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            {status === "active" ? "Active" : "Archived"}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Action",
      cell: ({ row }) => {
        const skill = row.original;

        if (skill.skill_status === "archived") {
          const isRestoring = restoringId === Number(skill.skill_id);

          return (
            <button
              type="button"
              onClick={() => handleRestore(skill)}
              disabled={restoringId !== null}
              title="Restore skill"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-parent-green px-4 py-1 text-[11px] text-white hover:bg-parent-accent disabled:cursor-not-allowed disabled:opacity-50 lg:text-xs xl:text-sm"
            >
              {isRestoring && <Loader2 size={12} className="animate-spin" />}
              {isRestoring ? "Restoring..." : "Reassign"}
            </button>
          );
        }

        return (
          <button
            type="button"
            onClick={() => handleRemove(skill)}
            title="Archive skill"
            className="rounded-full bg-reject px-4 py-1 text-[11px] text-white hover:bg-reject/80 lg:text-xs xl:text-sm"
          >
            Remove
          </button>
        );
      },
    },
  ];
  return (
    <div className="flex min-h-0 flex-1 cursor-default flex-col  bg-egg font-[Poppins]">
      <Header navItems={NAV_ITEMS} />
      <div className="flex min-h-0 flex-1 flex-col gap-2 py-4">
        {/* HEADER */}
        <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl py-2 font-[Poppins]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-[PoppinsBold] text-sm text-parent-green sm:text-base">
            <h2>{subject} :</h2>
            <span className="font-[Poppins] text-xs text-gray-600 sm:text-sm">
              S.Y {SCHOOL_YEAR}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
            <button
              type="button"
              onClick={() =>
                navigate(
                  `/admin/academic/core-subjects?sy_grade_level_id=${syGradeLevelId}&level=${encodeURIComponent(
                    level,
                  )}`,
                )
              }
              className="h-8 shrink-0 rounded-full border border-parent-accent/25 bg-bone px-4 text-[12px] lg:text-xs xl:text-sm text-gray-500 hover:bg-gray-100"
            >
              Go Back
            </button>
            <button
              type="button"
              onClick={() => setIsAddOpen(true)}
              className="h-8 shrink-0 rounded-full bg-parent-green px-4 text-[12px] lg:text-xs xl:text-sm font-[Poppins] text-white hover:bg-parent-accent"
            >
              Assign Skill
            </button>
          </div>
        </div>
        {/* SKILLS */}
        <DataTable data={skills} columns={columns} loading={loading} />
      </div>
      {/* ASSIGN SKILL MODAL */}
      <AddSkillModal
        isOpen={isAddOpen}
        skills={availableSkills}
        selectedSkillIds={selectedSkillIds}
        onToggle={handleSkillToggle}
        onCancel={() => {
          setIsAddOpen(false);
          setSelectedSkillIds([]);
        }}
        onAdd={handleAssign}
        isSubmitting={savingAssign}
      />

      {/* ARCHIVE SKILL MODAL */}
      <RemoveSkillModal
        isOpen={isRemoveOpen}
        onCancel={() => {
          setIsRemoveOpen(false);
          setRemoveTarget(null);
        }}
        onRemove={confirmRemove}
        isSubmitting={savingRemove}
      />
    </div>
  );
};
export default Skills;
