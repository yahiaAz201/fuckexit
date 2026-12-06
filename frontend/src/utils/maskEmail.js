export default function maskEmail(email) {
  if (!email || typeof email !== "string") return "";

  const [local, domain] = email.split("@");
  if (!domain) return email; // not a valid email, return as-is

  // Keep only the first 2 characters of the local part
  const visible = local.slice(0, 2);

  return `${visible}***@${domain}`;
}
