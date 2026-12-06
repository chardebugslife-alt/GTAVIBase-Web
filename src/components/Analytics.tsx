const gaId = process.env.NEXT_PUBLIC_GA_ID ?? "";

/** GA4, loaded after the Consent Mode defaults set in the root layout. Renders
 *  nothing until NEXT_PUBLIC_GA_ID is configured. */
export function Analytics() {
  if (!gaId) return null;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`,
        }}
      />
    </>
  );
}
