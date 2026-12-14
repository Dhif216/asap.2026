interface MapPlace {
  label: string;
  venue: string;
  address: string;
  locality: string;
  region: string;
  country: string;
  lat: number;
  lng: number;
  source: string;
}

interface MapHelpersApi {
  mapsDirectionsUrl(place: MapPlace): string | null;
  mountMap(
    element: HTMLElement | null,
    options: { places: MapPlace[]; baseStyle: string },
    onFallback: () => void,
  ): void;
}

declare global {
  interface Window {
    HatchMaps?: unknown;
    MapHelpers?: MapHelpersApi;
  }

  const MapHelpers: MapHelpersApi;
}

export {};
