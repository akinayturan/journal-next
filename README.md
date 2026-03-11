# Journal Next

TR: Bu proje, `UCBAD`, `IJEPEM`, `JIEAS` ve benzeri DergiPark dergi sitelerini tek kod tabanından yönetmek ve Vercel üzerinde ayrı ayrı yayınlamak için hazırlanmıştır.

EN: This project is designed to manage `UCBAD`, `IJEPEM`, `JIEAS`, and similar DergiPark journal websites from a single codebase and deploy them separately on Vercel.

## Setup / Kurulum

```bash
bun install
cp .env.example .env.local
bun run dev
```

TR: Geliştirme için `.env.local` oluşturup site seçimini buradan yapın.

EN: Create `.env.local` for local development and select the target site there.

## Site Selection / Site Secimi

```env
NEXT_PUBLIC_API_ENDPOINT=https://api.iseser.com
NEXT_PUBLIC_SITE_KEY=ucbad
```

TR: `NEXT_PUBLIC_SITE_KEY` değeri ile hangi dergi sitesinin çalışacağını belirlersiniz.

EN: `NEXT_PUBLIC_SITE_KEY` determines which journal site will run.

Supported values / Desteklenen degerler:

- `ucbad`
- `ijepem`
- `jieas`

## Vercel Deployment / Vercel Yayini

TR: Her dergi için Vercel üzerinde ayrı bir proje açıp aynı repo/kodu kullanabilirsiniz. Her Vercel projesinde sadece environment variable değerlerini değiştirmeniz yeterlidir.

EN: You can create a separate Vercel project for each journal while using the same repository/codebase. The only required change per Vercel project is the environment variable configuration.

Suggested environment variables for Vercel / Vercel icin onerilen environment variable degerleri:

```env
NEXT_PUBLIC_API_ENDPOINT=https://api.iseser.com
NEXT_PUBLIC_SITE_KEY=ucbad
```

TR: Ornek olarak bir Vercel projesi `ucbad`, diğeri `ijepem` olacak şekilde ayarlanabilir. Bu sayede UCBAD, IJEPEM gibi DergiPark tabanli dergi siteleri tek projeden cogaltilabilir.

EN: For example, one Vercel project can be configured with `ucbad` and another with `ijepem`. This allows DergiPark-based journal sites such as UCBAD and IJEPEM to be generated from the same project.

## Shared Configuration / Ortak Yapilandirma

TR: Tekrarlayan site içerikleri merkezi olarak `config/site-config.js` dosyasında tutulur.

EN: Repeated site content is stored centrally in `config/site-config.js`.

Managed from this file / Bu dosyadan yonetilen alanlar:

- metadata
- header top bar
- navigation / navigasyon
- homepage intro sections / ana sayfa tanitim alanlari
- footer
- contact page content / iletisim sayfasi icerikleri

## Logo Source / Logo Kaynagi

TR: Logo bilgisi de `config/site-config.js` içinden yönetilir. Logo yerel bir dosya yolu veya tam bir uzak bağlantı olabilir.

EN: Logo settings are also managed from `config/site-config.js`. The logo can be either a local file path or a full remote URL.

Example / Ornek:

```js
logo: {
  type: 'local',
  src: '/ucbad-logo.png',
  width: 100,
  alt: 'UCBAD'
}
```

```js
logo: {
  type: 'remote',
  src: 'https://example.com/logo.png',
  width: 100,
  alt: 'UCBAD'
}
```

## Asset Convention / Asset Adlandirma Kurali

TR: Siteye özel logo ve favicon dosyaları tek bir isimlendirme kuralıyla tutulur. Onerilen düzen:

EN: Site-specific logo and favicon files are stored with a single naming convention. Recommended pattern:

```text
public/logo-{siteKey}.{ext}
public/favicon-{siteKey}.ico
public/favicon-{siteKey}.png
public/favicon-{siteKey}/...
public/sitemap_document-{siteKey}.xml
```

Examples / Ornekler:

```text
public/logo-ucbad.png
public/logo-ijepem.png
public/logo-jieas.jpg
public/favicon-ucbad.ico
public/favicon-ijepem.ico
public/favicon-jieas.ico
public/sitemap_document-ucbad.xml
public/sitemap_document-ijepem.xml
```

TR: `config/site-config.js` içinde her site icin sadece ilgili asset yolu tanimlanir; metadata ve head alanlari bunu otomatik kullanir.

EN: In `config/site-config.js`, each site only defines its own asset paths; metadata and head fields use them automatically.
