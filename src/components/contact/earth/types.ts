
export type Three = typeof import("three");

export type Station = { name: string; logo: string };

export type EarthState = {

  selected: string;

  aim: boolean;
  zoom: number;
};

export type EarthHome = { lat: number; lon: number; short: string };

export type EarthOptions = {
  home: EarthHome;
  stations: Station[];
  state: EarthState;
  onSelect: (name: string) => void;
  onReady: () => void;
};
