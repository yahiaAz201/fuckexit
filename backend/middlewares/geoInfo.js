import device from "../utils/device.js";

const geoInfo = async (req, res, next) => {
  const ip = req.headers["x-forwarded-for"]?.split(",")[0].trim() || req.socket.remoteAddress;
  const details = await device.getIpDetails(ip);
  req.geoInfo = details;

  next();
};

export default geoInfo;
