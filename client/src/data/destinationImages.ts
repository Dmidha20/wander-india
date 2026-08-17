const imageOptions = "auto=format&fit=crop&w=1400&q=85";

export const destinationImages: Record<string, string> = {
  // Jaipur — Hawa Mahal
  Jaipur: `https://images.unsplash.com/photo-1524230507669-5ff97982bb5e?${imageOptions}`,

  // Goa — Beach
  Goa: `https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?${imageOptions}`,

  // Manali — Mountains
  Manali: `https://images.unsplash.com/photo-1470770841072-f978cf4d019e?${imageOptions}`,

  // Rishikesh — River / mountains
  Rishikesh: `https://images.unsplash.com/photo-1720819029162-8500607ae232?${imageOptions}`,

  // Munnar — Green tea plantations
  Munnar: `https://images.unsplash.com/photo-1593693411515-c20261bcad6e?${imageOptions}`,

  // Varanasi — Ghats
  Varanasi: `https://images.unsplash.com/photo-1706186839147-0d708602587b?${imageOptions}`,
};

export const fallbackDestinationImage = `https://images.unsplash.com/photo-1529156069898-49953e39b3ac?${imageOptions}`;
export const heroImage = `https://images.unsplash.com/photo-1524492412937-b28074a5d7da?${imageOptions}`;

export function getDestinationImage(name: string): string {
  return destinationImages[name] ?? fallbackDestinationImage;
}
