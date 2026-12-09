// The work travels in the address, after `#`, which is never sent to a server.

async function pipe(bytes: Uint8Array<ArrayBuffer>, stream: GenericTransformStream) {
  const out = (new Response(bytes).body as ReadableStream<Uint8Array>).pipeThrough(stream)

  return new Uint8Array(await new Response(out).arrayBuffer())
}

/** Code, compressed and safe to put in an address. */
export async function packCode(code: string): Promise<string> {
  const packed = await pipe(new TextEncoder().encode(code), new CompressionStream('deflate-raw'))

  return btoa(String.fromCharCode(...packed))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '')
}

/** The code of an address, or nothing when it cannot be read. */
export async function unpackCode(text: string): Promise<string | undefined> {
  try {
    const binary = atob(text.replaceAll('-', '+').replaceAll('_', '/'))
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))

    return new TextDecoder().decode(await pipe(bytes, new DecompressionStream('deflate-raw')))
  } catch {
    return undefined
  }
}
