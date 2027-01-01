RESOURCE GUIDES

1. 
     az-resource-guide/            -> coreymcdaniel.com/az-resource-guide/   (Arizona Resource Guide)
     california-resources-guide/   -> coreymcdaniel.com/california-resources-guide/
     nevada-resources-guide/       -> coreymcdaniel.com/nevada-resources-guide/
     colorado-resources-guide/     -> coreymcdaniel.com/colorado-resources-guide/
     new-york-resources-guide/     -> coreymcdaniel.com/new-york-resources-guide/
     new-mexico-resources-guide/   -> coreymcdaniel.com/new-mexico-resources-guide/
     massachusetts-resources-guide/ -> coreymcdaniel.com/massachusetts-resources-guide/
 
   Each folder holds index.html and an assets/ folder with its CSS and JS files.
   (The file names include a fingerprint, so browsers can cache them for a year and still get updates.)
   The new az-resource-guide/index.html replaces the old one.

2. Copy the files in images/ into your site's images/ folder (share pictures for each page).

3. Paste _headers-snippet.txt into _headers, below the /contact block.
   The original six guides need it to submit their forms. Massachusetts links to GitHub issues directly.
   It also tells browsers to cache each page's assets/ files for a year.

4. Optional: paste _redirects-snippet.txt into _redirects.
   Your existing /free-and-cheap-hacks -> /az-resource-guide/ redirect stays as it is.

5. Add the seven addresses in sitemap-resource-guides.xml to your sitemap.xml
   (/az-resource-guide/ is already in it).

SPEED, SECURITY AND SEO FOR THE ORIGINAL SIX GUIDES (checked with Google Lighthouse, mobile, under the site's security rules)
   Performance 99-100, Accessibility 100, Best Practices 100, SEO 100 on all six pages.
   - No code or styles inside the pages; strict Content-Security-Policy, same as /contact.
   - No outside fonts or trackers; the site's own Inter font is preloaded.
   - Long lists only draw what is on screen, so big pages stay quick.
   - One h1 per page, canonical link, description, Open Graph and Twitter cards with 1200x630 images,
     structured data (WebPage, BreadcrumbList, ItemList), sitemap with dates and images.

Things on the site that still point at the old page and that need to be cleaned afterwards:
   - css/free-and-cheap-hacks.css and js/free-and-cheap-hacks.js are only used by the old Arizona page;
     the new page does not need them.
   - images/free-and-cheap-hacks-og.jpg is replaced by images/az-resource-guide-og.jpg.

