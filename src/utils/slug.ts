export function transliterateSlug(id: string): string {
  const ru = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'zh',
    'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o',
    'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts',
    'ч': 'ch', 'ш': 'sh', 'щ': 'sch', 'ь': '', 'ы': 'y', 'ъ': '', 'э': 'e', 'ю': 'yu',
    'я': 'ya', ' ': '-', ':': '', '(': '', ')': '', '.': '', ',': ''
  };
  
  return id
    .toLowerCase()
    .split('')
    .map(char => ru[char as keyof typeof ru] !== undefined ? ru[char as keyof typeof ru] : char)
    .join('')
    .replace(/-+/g, '-') // collapse multiple dashes
    .replace(/\/+/g, '/') // collapse multiple slashes
    .replace(/^-+|-+$/g, ''); // trim dashes from ends
}
