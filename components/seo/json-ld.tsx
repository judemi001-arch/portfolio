export type JsonLdProps = { data: Record<string, unknown> };

/** Escapes "<" so settings-controlled copy cannot break out of the JSON script. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}