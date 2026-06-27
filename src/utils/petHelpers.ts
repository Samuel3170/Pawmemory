export function formatYearsTogether(birthDate?: string, passedDate?: string): string | null {
  const birth = parseYear(birthDate);
  const passed = parseYear(passedDate);

  if (birth && passed && passed >= birth) {
    const years = passed - birth;
    if (years === 0) return 'Less than a year together';
    if (years === 1) return '1 year together';
    return `${years} years together`;
  }

  if (birth && passed) {
    return `${birth} – ${passed}`;
  }

  if (birth) return `Since ${birth}`;
  if (passed) return `Forever since ${passed}`;

  return null;
}

function parseYear(value?: string): number | null {
  if (!value?.trim()) return null;
  const match = value.trim().match(/\d{4}/);
  return match ? Number(match[0]) : null;
}
