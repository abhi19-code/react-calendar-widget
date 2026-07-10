export default function sanitize(text) {
  return text.replace(/[<>]/g, "");
}