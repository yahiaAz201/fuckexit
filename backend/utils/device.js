import axios from "axios";

const countryCodeToEmoji = (countryCode) => {
  return countryCode.toUpperCase().replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt()));
};

const getIpDetails = async (ip) => {
  const country = { ip, name: "", code: "", emoji: "" };
  try {
    const response = await axios.get(`http://ip-api.com/json/`); // ${ip == "::1" ? "" : ip}
    const ipDetails = response.data;

    const country = {};

    country["name"] = ipDetails.country || "Unknown";
    country["code"] = ipDetails.countryCode || "Unknown";
    country["emoji"] = countryCodeToEmoji(country["code"]);

    return { ip, country };
  } catch (error) {
    console.warn("#[WARNING]", error.message);
    return { ip, country };
  }
};

export default { getIpDetails, countryCodeToEmoji };
