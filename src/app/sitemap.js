export default function sitemap() {
  const lastModified = new Date();

  return [
    {
      url: "https://virtucom.lt",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://virtucom.lt/privatumas",
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
