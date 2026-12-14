interface JelloIssue {
  id: string;
  title: string;
}

export function validateIssue(data: any): JelloIssue {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Invalid data type");
  } 

  const record = data as Record<string, unknown>;

  if (typeof record.id !== "string") {
    throw new Error("Invalid id");
  }
  if (typeof record.title !== "string") {
    throw new Error("invalid title");
  }

  return {
    id: record.id,
    title: record.title
  };
}
