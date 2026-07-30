export const getDuration = (
  start: string,
  end: string | null,
  language: string
): string => {
  const startDate = new Date(start);
  const endDate = end ? new Date(end) : new Date();
  const months =
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
    (endDate.getMonth() - startDate.getMonth());
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (language === 'pt') {
    if (years > 0 && remainingMonths > 0) return `${years}a ${remainingMonths}m`;
    if (years > 0) return `${years} ano${years > 1 ? 's' : ''}`;
    return `${remainingMonths} ${remainingMonths === 1 ? 'mês' : 'meses'}`;
  } else {
    if (years > 0 && remainingMonths > 0) return `${years}y ${remainingMonths}m`;
    if (years > 0) return `${years} year${years > 1 ? 's' : ''}`;
    return `${remainingMonths} month${remainingMonths === 1 ? '' : 's'}`;
  }
};

export const formatPeriod = (
  start: string,
  end: string | null,
  language: string
): string => {
  const startDate = new Date(start);
  const endDate = end ? new Date(end) : null;
  const locale = language === 'pt' ? 'pt-PT' : 'en-US';
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    year: 'numeric',
  };
  const startStr = startDate.toLocaleDateString(locale, options);
  const endStr = endDate
    ? endDate.toLocaleDateString(locale, options)
    : language === 'pt'
    ? 'Presente'
    : 'Present';
  return `${startStr} – ${endStr}`;
};