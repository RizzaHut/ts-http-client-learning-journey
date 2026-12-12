function getDomainNameFromURL(url: string): string {
  const urlObject = new URL(url);
  return urlObject.hostname;
}

// don't touch below this line

export { getDomainNameFromURL };
