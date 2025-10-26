// Version rotation and maintenance window utilities

export function getDailyBuildNumber(): number {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  return 1700 + (seed % 100);
}

export function isMaintenanceWindow(): boolean {
  const now = new Date();
  const hour = now.getHours();
  return hour >= 19 && hour < 20; // 7-8 PM local time
}

export function getErrorCode(): { code: string; msg: string } {
  if (isMaintenanceWindow()) {
    return {
      code: 'MT-BUILD-022',
      msg: 'Maintenance Extended'
    };
  }
  return {
    code: 'MT-BUILD-019',
    msg: 'Prototype server offline'
  };
}
