export const IMAGE_MANIFEST = [
  "https://images.pexels.com/photos/39192382/pexels-photo-39192382.jpeg?auto=compress&cs=tinysrgb&w=1400",
  "https://images.unsplash.com/photo-1665231795856-769fb08a90bc?w=1100&q=75&auto=format&fit=crop",
] as const;

export type ManifestImage = (typeof IMAGE_MANIFEST)[number];
