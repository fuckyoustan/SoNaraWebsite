import type { Feature } from '../data/site';

export function getFeatureById(features: Feature[], id: string): Feature {
  return features.find((feature) => feature.id === id) ?? features[0];
}
