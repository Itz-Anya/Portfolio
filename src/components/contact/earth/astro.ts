
export const toVector = (lat: number, lon: number) => {
  const a = (lat * Math.PI) / 180;
  const o = (lon * Math.PI) / 180;
  return [Math.cos(a) * Math.cos(o), Math.sin(a), -Math.cos(a) * Math.sin(o)] as const;
};

export const subsolarPoint = (date: Date) => {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = (date.getTime() - start) / 86_400_000;
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60;
  return { lat: -23.44 * Math.cos((2 * Math.PI * (day + 10)) / 365), lon: (12 - hours) * 15 };
};
