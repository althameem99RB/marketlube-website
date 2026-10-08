zajel.com: fixes needed (checked 7 Oct 2026)

The site is live and looks right to visitors, but search engines are being told the wrong address. Please fix these in this order.

1. Set the site's public address. Every page's canonical link, og:url, og:image, the structured data, all 26 URLs in /sitemap.xml and the "Host" line in /robots.txt point to http://localhost:3000. The production environment variable for the site URL (the one the code uses for its base URL, for example NEXT_PUBLIC_SITE_URL or SITE_URL) was not set at build time. Set it to https://zajel.com and rebuild. Check: "view source" on the home page shows <link rel="canonical" href="https://zajel.com/">, and https://zajel.com/sitemap.xml lists https://zajel.com/... addresses.
2. One address only: https://www.zajel.com currently serves a full duplicate copy. Redirect it permanently (301) to https://zajel.com.
3. HTTP: http://zajel.com does not answer at all. Redirect it (301) to https://zajel.com.
4. Old addresses: the previous site's pages now return 404, for example /Home/Index, /AboutUs/Index, /ContactUs/Index, /Services/... and /Tracking. Add permanent (301) redirects from each old address to its new page (home, about, contact, the matching service page, tracking).
5. zajel.ae fails its secure (HTTPS) connection. Fix the certificate, or redirect it to https://zajel.com.
6. The footer's "Customs Submission" link to the customs portal is missing. Please restore it.
7. The home page has two H1 headings. Keep one.
8. Rename the image file that starts with "ChatGPT-Image" to a descriptive name (for example zajel-courier-hero.webp) and update its reference.
9. When 1 to 4 are live: submit https://zajel.com/sitemap.xml in Google Search Console and Bing Webmaster Tools, and request indexing of the home page.

Optional: a small "Website by Marketlube" credit in the footer, linking https://marketlube.in.
