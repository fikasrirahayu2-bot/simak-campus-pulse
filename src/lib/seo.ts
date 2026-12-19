export function buatMeta(judul: string, deskripsi: string) {
  const judulLengkap = `${judul} · SIMAK`;
  return [
    { title: judulLengkap },
    { name: "description", content: deskripsi },
    { property: "og:title", content: judulLengkap },
    { property: "og:description", content: deskripsi },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ];
}
