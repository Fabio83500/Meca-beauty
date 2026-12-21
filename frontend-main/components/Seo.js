import Head from "next/head";
import { useRouter } from "next/router";

const SITE = "https://mecabeauty.fr";

export default function Seo({ title, description, image = "/images/gel1.jpg" }) {
  const { asPath } = useRouter();
  const url = SITE + (asPath === "/" ? "" : asPath.split("#")[0]);
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:site_name" content="Meca Beauty by Anaïs" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={SITE + image} />
    </Head>
  );
}
