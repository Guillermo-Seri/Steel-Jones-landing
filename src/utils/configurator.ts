import {
  BASE_PRICES_USD,
  EXTRAS,
  GarmentType,
  MATERIALS,
  SILHOUETTES,
} from '../data/content';

export interface BespokeConfigState {
  garment: GarmentType;
  silhouetteId: string;
  materialId: string;
  selectedExtraIds: string[];
  monogramText: string;
}

export interface CommissionItem extends BespokeConfigState {
  bundleId: string;
}

export type MeasurementUnit = 'cm' | 'in';

export interface GuidedMeasurements {
  unit: MeasurementUnit;
  height: string;
  weight: string;
  chest: string;
  shoulders: string;
  sleeve: string;
  headCircumference: string;
  hatOvalProfile: 'regular' | 'long' | 'round';
}

export function getDefaultConfig(garment: GarmentType): BespokeConfigState {
  const firstSilhouette = SILHOUETTES.find((s) => s.garment === garment)!;
  const firstMaterial = MATERIALS.find((m) => m.garment === garment)!;
  const defaultExtras = EXTRAS.filter((e) => e.garment === garment && e.defaultSelected).map(
    (e) => e.id
  );
  return {
    garment,
    silhouetteId: firstSilhouette.id,
    materialId: firstMaterial.id,
    selectedExtraIds: defaultExtras,
    monogramText: '',
  };
}

export function calculateConfigPriceUsd(item: BespokeConfigState): number {
  const activeMaterial =
    MATERIALS.find((m) => m.garment === item.garment && m.id === item.materialId) ||
    MATERIALS.find((m) => m.garment === item.garment)!;
  const activeExtras = EXTRAS.filter(
    (e) => e.garment === item.garment && item.selectedExtraIds.includes(e.id)
  );
  return (
    BASE_PRICES_USD[item.garment] +
    activeMaterial.priceDeltaUsd +
    activeExtras.reduce((sum, ex) => sum + ex.priceUsd, 0)
  );
}

export function buildShareableConfigUrl(item: BespokeConfigState): string {
  const params = new URLSearchParams();
  params.set('g', item.garment);
  params.set('c', item.silhouetteId);
  params.set('m', item.materialId);
  if (item.selectedExtraIds.length > 0) {
    params.set('e', item.selectedExtraIds.join(','));
  }
  if (item.monogramText.trim()) {
    params.set('mono', item.monogramText.trim().slice(0, 5));
  }
  if (typeof window === 'undefined') {
    return `?${params.toString()}#configurador`;
  }
  return `${window.location.origin}${window.location.pathname}?${params.toString()}#configurador`;
}

export function parseConfigFromQuery(search: string): BespokeConfigState | null {
  try {
    const params = new URLSearchParams(search);
    const garmentParam = params.get('g');
    if (garmentParam !== 'jacket' && garmentParam !== 'fedora') return null;

    const defaults = getDefaultConfig(garmentParam);
    const cutParam = params.get('c');
    const matParam = params.get('m');
    const extrasParam = params.get('e');
    const monoParam = params.get('mono');

    const validSilhouette = SILHOUETTES.some(
      (s) => s.garment === garmentParam && s.id === cutParam
    )
      ? cutParam!
      : defaults.silhouetteId;

    const validMaterial = MATERIALS.some(
      (m) => m.garment === garmentParam && m.id === matParam
    )
      ? matParam!
      : defaults.materialId;

    const validExtras =
      extrasParam !== null
        ? extrasParam
            .split(',')
            .filter((id) => EXTRAS.some((ex) => ex.garment === garmentParam && ex.id === id))
        : defaults.selectedExtraIds;

    return {
      garment: garmentParam,
      silhouetteId: validSilhouette,
      materialId: validMaterial,
      selectedExtraIds: validExtras,
      monogramText: monoParam ? monoParam.toUpperCase().slice(0, 5) : '',
    };
  } catch {
    return null;
  }
}
