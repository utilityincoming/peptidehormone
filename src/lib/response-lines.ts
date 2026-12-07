/** Decode UTF-8 records even when a network chunk splits a line or a character. */
export async function* responseLines(body: ReadableStream<Uint8Array>) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let end = buffer.indexOf("\n");
      while (end >= 0) {
        yield buffer.slice(0, end).trimEnd();
        buffer = buffer.slice(end + 1);
        end = buffer.indexOf("\n");
      }
    }
    buffer += decoder.decode();
    if (buffer) yield buffer.trimEnd();
  } finally {
    await reader.cancel();
    reader.releaseLock();
  }
}
