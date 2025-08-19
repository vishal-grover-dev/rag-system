type Fields = Record<string, unknown>;

function withFields(level: string, message: string, fields?: Fields): string {
  const base = { level, message, time: new Date().toISOString(), ...fields };
  return JSON.stringify(base);
}

export const log = {
  info: (message: string, fields?: Fields) => console.log(withFields("info", message, fields)),
  warn: (message: string, fields?: Fields) => console.warn(withFields("warn", message, fields)),
  error: (message: string, fields?: Fields) => console.error(withFields("error", message, fields)),
};
