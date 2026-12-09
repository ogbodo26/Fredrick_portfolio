export const navigation = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Work", path: "/work" },
  { label: "Experience", path: "/experience" },
  { label: "Contact", path: "/contact" },
];

export function normalizePath(path) {
  return path.replace(/\/+$/, "") || "/";
}
