export const FAQ_LANDING_PAGE_LINKS = [
  { label: "Home", path: "/" },
  { label: "Admission", path: "/admission" },
  { label: "Transportation", path: "/transport" },
  { label: "Tuition Fee", path: "/tuitionfee" },
  { label: "Enrollment Form", path: "/enrollmentform" },
];

export const FAQ_LANDING_PAGE_PATHS = new Set(
  FAQ_LANDING_PAGE_LINKS.map((link) => link.path),
);
