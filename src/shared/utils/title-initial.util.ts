/** Returns the first letter of a title in capitals, to draw a placeholder icon. */
export function titleInitial(title: string): string {
  return title.trim().charAt(0).toUpperCase();
}
