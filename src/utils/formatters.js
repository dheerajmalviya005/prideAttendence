export const formatIndianDateTime = (dateString) => {
  return new Date(dateString).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });
};

export const formatIndianDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
  });
};

export const formatIndianTime = (dateString) => {
  return new Date(dateString).toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
  });
};

export const getRelativeTimeInHindi = (dateString) => {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffDays > 0) return `${diffDays} दिन पहले`;
  if (diffHours > 0) return `${diffHours} घंटे पहले`;
  if (diffMins > 0) return `${diffMins} मिनट पहले`;
  return "अभी";
};
