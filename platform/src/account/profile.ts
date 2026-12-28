import type { Student } from "../auth/student";

/** The account the way its owner sees it. */
export function ownProfile(student: Student) {
  const { id, name, email, phone, status, role, lang, firstName, lastName, birthDate, birthPlace, country, city } =
    student;
  const isPreview = role === "preview";
  const hasBasics = Boolean(phone && firstName && lastName);
  return {
    id,
    name,
    email,
    email_verified: Boolean(student.emailVerified),
    phone,
    status,
    role,
    lang,
    lic_key: status === "active" ? student.licKey : null,
    first_name: firstName || "",
    last_name: lastName || "",
    birth_date: birthDate || "",
    birth_place: birthPlace || "",
    country: country || "",
    city: city || "",
    /** Everything a certificate needs. */
    complete: isPreview || Boolean(hasBasics && birthDate && country),
    basics: isPreview || hasBasics,
  };
}
