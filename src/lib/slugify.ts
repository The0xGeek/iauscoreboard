export function slugify(name: string) {
  return name.trim().toLowerCase().replace(/\s+/g, "-");
}
