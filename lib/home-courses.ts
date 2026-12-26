// The course cards high on the homepage ("Which course are you looking for?").
//
// WHY (2026-12-26). GA4 + CRM, 2026-11-13..12-24: the homepage had 331 views and 5 leads, and no course link in its first screens.
//
// WHICH COURSES. B.Ed teaching subjects, most asked for first (CRM website leads 2026, read 2026-12-26). The CRM subject Biological
// Science has no page of its own: Zoology and Botany graduates take it, so those two pages stand for it. Every subject page has the
// enquiry form within the first two phone screens.

export type HomeCourseIcon = "monitor" | "microscope" | "calculator" | "book" | "languages" | "globe" | "leaf" | "chart" | "grid"
export type HomeCourse = { label: string; hint: string; href: string; icon: HomeCourseIcon }

export const HOME_COURSES: ReadonlyArray<HomeCourse> = [
  { label: "Computer Science", hint: "B.Ed", href: "/admissions/computer-science", icon: "monitor" },
  { label: "Zoology", hint: "Biological Science", href: "/admissions/zoology", icon: "microscope" },
  { label: "Commerce", hint: "B.Ed", href: "/admissions/commerce", icon: "calculator" },
  { label: "English", hint: "B.Ed", href: "/admissions/english", icon: "book" },
  { label: "Tamil", hint: "B.Ed", href: "/admissions/tamil", icon: "languages" },
  { label: "Social Science", hint: "B.Ed", href: "/admissions/social-science", icon: "globe" },
  { label: "Botany", hint: "Biological Science", href: "/admissions/botany", icon: "leaf" },
  { label: "Economics", hint: "B.Ed", href: "/admissions/economics", icon: "chart" },
  { label: "All subjects", hint: "B.Ed", href: "/admissions", icon: "grid" },
]
