const phaseNames = {
  nigredo: "Nigredo",
  albedo: "Albedo",
  rubedo: "Rubedo",
};

export function mapWritingRow(row, profile = null) {
  return {
    id: row.id,
    titolo: row.title,
    contenuto: row.content
      .split(/\r?\n\s*\r?\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    autore: row.author_name,
    fase: phaseNames[row.phase],
    data: row.created_at.slice(0, 10),
    createdAt: row.created_at,
    isPublic: row.is_public,
    userId: row.user_id,
    avatarUrl: profile?.avatarUrl || "",
    substackUrl: profile?.substackUrl || "",
  };
}

export function toDatabasePhase(phase) {
  return phase.toLowerCase();
}
