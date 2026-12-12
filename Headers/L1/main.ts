function getContentType(resp: Response): string {
  return resp.headers.get("content-type") ?? "";
}

// don't touch below this line

export { getContentType };
