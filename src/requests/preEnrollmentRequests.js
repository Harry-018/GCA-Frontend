import API from "../api/api";

export const getDashboard = async (school_year_id = null) => {
  return API.get("/api/dashboard", {
    params: school_year_id ? { school_year_id } : {},
  });
};

const normalizeApplicationStudents = (data = {}) => {
  const sourceStudents = Array.isArray(data.students) ? data.students : [data];

  return sourceStudents.map((student = {}) => {
    const studentFields = { ...student };

    delete studentFields.students;
    delete studentFields.verification_id;

    return {
      ...studentFields,
      parents: Array.isArray(student.parents) ? student.parents : [],
    };
  });
};

// The enrollment form supports one or many students per verified application.
// Always send the same { verification_id, students: [...] } contract so the
// backend only needs one submission path.
export const applyApplication = async (data) => {
  return API.post(`/api/preEnrollment/application`, {
    verification_id: data?.verification_id ?? null,
    students: normalizeApplicationStudents(data),
  });
};

export const getApplications = async ({
  page,
  limit = 10,
  application_status,
  search = "",
}) => {
  return API.get(`/api/preEnrollment/applications`, {
    params: {
      page,
      limit,
      application_status,
      search: search.trim(),
    },
  });
};

export const getRecentApplicants = async () => {
  return API.get("/api/preEnrollment/applications/recent");
};

export const getApplicationById = (application_id) => {
  return API.get(`/api/preEnrollment/applications/${application_id}`);
};

export const approveApplicant = (data) => {
  return API.post("/api/preEnrollment/app-approval", data);
};

export const bulkApproveApplicants = (data) => {
  return API.patch("/api/preEnrollment/app-approval", data);
};

export const getRejectionReasons = () => {
  return API.get("/api/preEnrollment/rejection-reasons");
};

export const rejectApplicant = (application_id, rejection_reason_id) => {
  return API.patch(`/api/preEnrollment/applications/reject`, {
    application_id,
    rejection_reason_id,
  });
};

export const getApprovedApplicants = async (
  sub_date,
  search = "",
  page = 1,
  limit = 10,
) => {
  return API.get("/api/preEnrollment/app-approval", {
    params: {
      sub_date,
      search: search.trim(),
      page,
      limit,
    },
  });
};

// Approval availability needs every schedule booked on the selected day, not
// just one table page. Fetch any remaining pages before disabling time options.
export const getApprovedApplicantsForDate = async (sub_date) => {
  const firstPage = await getApprovedApplicants(sub_date, "", 1, 1000);
  const applicants = Array.isArray(firstPage?.data?.data)
    ? firstPage.data.data
    : [];
  const totalPages = Number(firstPage?.data?.pagination?.totalPages ?? 1);

  if (!Number.isFinite(totalPages) || totalPages <= 1) return applicants;

  const remainingPages = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, index) =>
      getApprovedApplicants(sub_date, "", index + 2, 1000),
    ),
  );

  return [
    ...applicants,
    ...remainingPages.flatMap((response) =>
      Array.isArray(response?.data?.data) ? response.data.data : [],
    ),
  ];
};

export const enrollApplicant = (app_approval_id) => {
  return API.post(`/api/preEnrollment/students/${app_approval_id}`);
};

export const rejectApprovedApplicant = (app_approval_id, data) => {
  return API.post(
    `/api/preEnrollment/app-approval/${app_approval_id}/reject`,
    data,
  );
};

export const rescheduleApprovedApplicant = (app_approval_id, data) => {
  return API.patch(`/api/preEnrollment/app-approval/${app_approval_id}`, data);
};
