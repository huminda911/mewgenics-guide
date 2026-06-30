export function AdSensePlaceholder() {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  if (!clientId) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-4">
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot="0000000000"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
