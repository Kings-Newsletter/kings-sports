export type Metadata = Record<string, any>;

export namespace MetadataRoute {
  export type Sitemap = Array<{ url: string; lastModified?: Date; changeFrequency?: string; priority?: number }>;
  export type Robots = { rules: Array<Record<string, unknown>>; sitemap?: string; host?: string };
}
