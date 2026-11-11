// Serializers for the Tools code generators. Pasted or typed text must never
// change the structure of the generated data source, so every value is
// emitted as an escaped JS literal instead of being interpolated raw.

// Double-quoted string literal ("..."), escaping quotes, backslashes and newlines.
export const jsString = (value) => JSON.stringify(String(value ?? ""));

// Backtick template literal (`...`) whose content is never interpolated:
// escapes backslashes, backticks and `${`.
export const jsTemplate = (value) =>
  "`" +
  String(value ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${") +
  "`";
