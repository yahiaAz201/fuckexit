function extractKyc(kycInfo) {
  if (!kycInfo || typeof kycInfo !== "object") return null;

  // Find the first value that is an object with the fields we care about
  const record = Object.values(kycInfo).find((v) => v && typeof v === "object" && !Array.isArray(v) && ("authRealName" in v || "firstName" in v || "countryCode" in v));

  return {
    name: record?.authRealName || [record?.firstName, record?.lastName].filter(Boolean).join(" ") || record?.authName || "N/A",
    countryCode: record?.countryCode || "N/A",
    country: record?.country || "N/A",
  };
}

export default extractKyc;
