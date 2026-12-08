# A&T Tactical Solutions website

This guide is for the person who will look after the website and Google Search. You do not need to be a developer to follow it. When a step needs the code, it names the file and the exact place to edit.

The public website is:

**https://attacticalsolutions.com/**

The current administrator's Google verification meta tag is in `index.html`. Ownership is still not finished until that tag is on the live homepage and Google says the property is verified. Do not replace that tag with an example code.

## 1. Project overview

A&T Tactical Solutions (also written A&T Solutions) is a security consulting and tactical training company. The website explains the work already written on the pages: community security and preparedness, security consulting for companies and infrastructure projects, and tactical and civilian critical-response training. It also has a page about the leadership team and a contact section on the homepage.

The same pages are published in four languages:

| Language | Folder | Example |
| --- | --- | --- |
| English | repository root | `https://attacticalsolutions.com/` |
| Hebrew | `he/` | `https://attacticalsolutions.com/he/` |
| Spanish | `es/` | `https://attacticalsolutions.com/es/` |
| French | `fr/` | `https://attacticalsolutions.com/fr/` |

Hebrew pages use `lang="he"` and `dir="rtl"`. Each page has `hreflang` links to the other languages. The English homepage is the `x-default` page.

### Technology stack

The site is static HTML, CSS and a small JavaScript file. There is no build step, no package install and no database. What you see in the repository is what visitors receive.

| Piece | Where it lives |
| --- | --- |
| English pages | `index.html`, `communities.html`, `corporate.html`, `programs.html`, `who-we-are.html` |
| Hebrew, Spanish, French | `he/`, `es/`, `fr/` — the same five pages in each folder |
| Design | `assets/css/site.css` |
| Menu, year and contact form | `assets/js/site.js` |
| Photographs | `assets/img/` |
| Icon | `favicon.svg` |
| Search engine files | `robots.txt`, `sitemap.xml` |
| Publishing | `.github/workflows/static.yml` |
| Custom domain | `CNAME` |

The contact form does not store messages on a server. Sending it opens the visitor's own email app, addressed to the email published on the site.

### Hosting

The website is published with **GitHub Pages** from the GitHub repository `erezoren/A-T-SOLUTIONS`.

GitHub Pages serves the custom domain **attacticalsolutions.com**. HTTPS is turned on. These addresses already redirect to the production site:

- `http://attacticalsolutions.com/` redirects to `https://attacticalsolutions.com/`
- `https://www.attacticalsolutions.com/` redirects to `https://attacticalsolutions.com/`
- `https://erezoren.github.io/A-T-SOLUTIONS/` redirects to `https://attacticalsolutions.com/`

An older address, `https://a-t-solutions.vercel.app/`, can still show a copy of the pages. It is not the production site. The GitHub repository "About" website field may still list that Vercel address. Change it to `https://attacticalsolutions.com/` when you next edit the repository details (the gear icon beside About on the repository home page). See [Troubleshooting](#9-troubleshooting) for the duplicate copy.

### Repository files that are not the public pages

| File | What it is |
| --- | --- |
| `README.md` | This guide |
| `SEO-SETUP.md` | A short pointer back to this guide. Older notes in that filename are retired |
| `seo-config.json` | A checklist of the public page titles. The HTML files are the source of truth |
| `CNAME` | Tells GitHub Pages to use `attacticalsolutions.com`. Leave this file in place |
| `CNAME.ready` | A leftover copy of the same domain name from before the domain went live |
| `switch-to-domain.py` | Retired. It now exits without changing files |
| `seo-changes.patch`, `VALIDATION.txt` | Historical notes from an earlier edit. They do not control the live site |
| `.nojekyll` | Tells GitHub not to run Jekyll on this static site |

## 2. Deployment

GitHub Actions publishes the site. The workflow file is `.github/workflows/static.yml`, named **Deploy static content to Pages**.

It runs when someone pushes to the `main` branch, and it can also be started by hand from the Actions tab. The workflow uploads the repository root and deploys that upload to GitHub Pages. There is no separate build folder. A file at the root of the repository, such as `sitemap.xml`, is published at the root of the website.

### How to make a change

1. Edit the page or file in this repository.
2. Put the change on the `main` branch. A pull request that is merged into `main` does this. A commit made directly on `main` does this too.
3. Open the repository on GitHub, choose **Actions**, and confirm **Deploy static content to Pages** finished with a green check for that commit.
4. Open the live page. Use a hard refresh so the browser does not show a saved copy (Ctrl+F5, or Cmd+Shift+R on a Mac).

GitHub Pages can take a minute or two after the green check before every visitor sees the new file. The workflow only publishes `main`. A change sitting on another branch is not on the public site.

### How to confirm a deployment

- The Actions run for that commit succeeded.
- `https://attacticalsolutions.com/` loads.
- View the page source and look for the change you made.

The custom domain is the single line in `CNAME`:

```
attacticalsolutions.com
```

Do not add `https://` inside that file. Do not delete it.

## 3. Google Search Console setup

Google Search Console is Google's free tool for site owners. It shows which Google searches lead to the site, which pages Google has indexed, and whether Google had trouble reading the site. It does not replace the website, and it is not Google Analytics. This project does not include Analytics.

### Create a Google account if you need one

Search Console uses a normal Google account. If the administrator does not have one, create it at [https://accounts.google.com/signup](https://accounts.google.com/signup). Use a company email address that the business can keep when people change roles, if one is available. A personal Gmail account also works.

Open Search Console at [https://search.google.com/search-console](https://search.google.com/search-console).

### Add the website property

In Search Console, add a property. Google offers two kinds. Add the URL-prefix property first, because this repository is prepared for that method.

**URL-prefix property (use this one first)**

- Enter exactly: `https://attacticalsolutions.com/`
- Include `https://`. Do not enter the `www` address, the `github.io` address, or the Vercel address.
- This property covers that address and the pages under it. `www` and the GitHub Pages project address already redirect here, so this is the property that matches the canonical URLs.

**Domain property (add this as well when you can edit DNS)**

- Enter: `attacticalsolutions.com`
- No `https://` and no path.
- A Domain property covers `http` and `https`, with and without `www`, and any future subdomain.
- Google verifies a Domain property only with a DNS TXT record. The HTML meta tag cannot verify a Domain property.
- On 8 December 2026 the domain's nameservers were `dns1.registrar-servers.com` and `dns2.registrar-servers.com` (Namecheap DNS). Confirm the current DNS host before you edit records, in case the domain has moved.

You can keep both properties. The URL-prefix property is the one this website file is set up to verify.

### Get the verification meta tag

1. Sign in to Search Console as the current administrator.
2. Add the URL-prefix property `https://attacticalsolutions.com/`.
3. Choose the **HTML tag** verification method.
4. Google shows one line that looks like this shape, with a real code in place of the word TOKEN:

   `<meta name="google-site-verification" content="TOKEN" />`

5. Copy that whole line. Google creates the code. Do not invent one, do not reuse an example from the internet, and do not commit a password or an API key.

### Where the tag lives

Open `index.html`. Near the top, inside `<head>`, the current tag sits under this comment:

```html
<!-- GOOGLE SEARCH CONSOLE: this is the HTML tag for the URL-prefix property https://attacticalsolutions.com/. Keep it while that owner needs to stay verified. A future owner adds their own tag on the next line. See README.md. -->
<meta name="google-site-verification" content="..." />
```

The homepage is the only page that needs this tag for the property `https://attacticalsolutions.com/`. Leave the existing tag in place.

If a second person verifies later, paste their tag on its own line under the comment, still inside `<head>`. Each verified owner has a different code. Keep every current owner's tag until that person has another way to prove ownership. See [Ownership and handover](#7-google-search-console-ownership-and-handover).

### Publish the tag

Commit the change to `main` and wait until **Deploy static content to Pages** succeeds. Then confirm the live homepage actually contains the tag:

1. Open `https://attacticalsolutions.com/`.
2. View the page source (right-click the page and choose View Page Source, or press Ctrl+U).
3. Search the source for `google-site-verification`.
4. The `content` value must be the same code Google showed. If it is missing, the deploy has not finished or the tag was saved on a branch that is not `main`.

You can also check from a terminal:

```bash
curl -s https://attacticalsolutions.com/ | grep google-site-verification
```

A result means the published homepage contains the tag. No result means Google cannot see it yet.

### Verify in Search Console

Go back to Search Console, still signed in as the same Google account, and click **Verify**.

Ownership is verified only when Google says it is verified. Putting the tag in the file is the preparation step. It is not verification by itself.

### If you use the Domain property instead

1. Add a Domain property for `attacticalsolutions.com`.
2. Google shows a TXT record name and a value that starts with `google-site-verification=`.
3. In the DNS control panel for the domain, add a TXT record with the value Google gives you. Do not invent the value.
4. Wait for DNS to update. This can take from a few minutes to 48 hours.
5. Click **Verify** in Search Console.
6. Leave the TXT record in place. Deleting it can remove that proof of ownership.

### Verification failures

| What you see | What to do |
| --- | --- |
| Google says the meta tag was not found | View the source of `https://attacticalsolutions.com/` and search for the tag. Publish to `main` if it is only in a pull request |
| The tag is in the file but not on the live site | Wait for the GitHub Action to finish, then check the source again |
| The code does not match | Paste the tag again from Search Console. Do not retype the code by hand |
| You verified `www`, `http://`, `github.io`, or the Vercel address | Add the property `https://attacticalsolutions.com/` and verify that one |
| You chose Domain property and used the meta tag | Domain property needs the DNS TXT record. The meta tag only verifies the URL-prefix property |
| The tag sits below `</head>` or in the page text | Move it into `<head>` in `index.html` |
| "Verification failed" right after a successful deploy | Wait a minute and click Verify again. Google fetches the live page, not your editor |

Official guide: [Verify your site ownership](https://support.google.com/webmasters/answer/9008080).

## 4. Sitemap management

The sitemap lists the public pages Google should know about.

- Source file: `sitemap.xml` in the repository root
- Live file: **https://attacticalsolutions.com/sitemap.xml**

It is written by hand. Nothing generates it during deploy. Because the workflow uploads the repository root, the file is published at the site root automatically.

The sitemap lists the five English pages and the same five pages in Hebrew, Spanish and French. That is 20 URLs. Each entry includes `hreflang` links so Google can see that those pages are translations of each other. Keep those links. Do not replace this file with a list of only the English pages.

The homepage contact section is part of `index.html` (`/#contact`). It is not a separate page, so it is not listed on its own. `index.html` is the same page as `/`, and `he/index.html` is the same page as `/he/`. The canonical address is the one with the trailing slash, and that is the one in the sitemap.

Each entry has a `<lastmod>` date. That date is the day the page content was last updated (8 December 2026 at the time this sitemap was written). When you change a page, change its `<lastmod>` to the day you change it, in `YYYY-MM-DD` form. Use the real day. Do not invent a date, and do not refresh every date when you only changed one page.

### Add a new public page

1. Create the HTML file, following the `<head>` pattern of the existing pages: its own title, its own meta description, a canonical URL on `https://attacticalsolutions.com/`, one H1, and `index, follow` in the robots meta tag. Add the Hebrew, Spanish and French versions in `he/`, `es/` and `fr/`, each with its own canonical URL and the same set of `hreflang` links.
2. Link the new page from the navigation and the footer in every language.
3. Add a `<url>` block to `sitemap.xml` for each language. Give each block the absolute `https://` address, today's `<lastmod>`, and `xhtml:link` alternates for `en`, `he`, `es` and `fr`, matching the blocks already in the file.
4. Merge to `main` and wait for the deploy.
5. Open `https://attacticalsolutions.com/sitemap.xml` and confirm the new addresses are there.

Do not list draft files, test pages, `localhost`, the Vercel address, or the `github.io` address. Do not list a page that has `noindex` in its robots meta tag.

### Submit the sitemap in Search Console

After the URL-prefix property is verified:

1. Open the property `https://attacticalsolutions.com/`.
2. Open **Sitemaps** (under Indexing).
3. Enter `sitemap.xml`.
4. Submit.

Google then fetches `https://attacticalsolutions.com/sitemap.xml`. If you also verified the Domain property, submit the same sitemap there.

### Check for sitemap errors

In Search Console, the Sitemaps report shows whether Google could read the file and how many pages it found. "Couldn't fetch" usually means the file is not live yet or the property is the wrong host. "URL not allowed" means an address in the sitemap is on a different site from the property.

Open the sitemap URL in a browser. You should see XML, not a 404 page.

## 5. robots.txt

- Source file: `robots.txt` in the repository root
- Live file: **https://attacticalsolutions.com/robots.txt**

`robots.txt` tells crawlers which parts of the site they may request. The current file allows all crawlers, including Googlebot, to read the whole site. It does not block CSS, JavaScript or images. Google needs those files to understand the pages. The file also points to the sitemap.

Leave it as it is unless you have a specific path that must stay out of search results. If you add a rule, add a narrow one, for example a single draft folder. Do not add `Disallow: /`. That line hides the entire website.

After a change, open `https://attacticalsolutions.com/robots.txt` and read it. In Search Console you can also use the robots.txt report, when Google shows one for the property, to see the copy Google fetched.

## 6. SEO maintenance

Search Console is useful after Google has data, which starts once the property is verified and Google has crawled the site. A brand-new property often shows little or nothing for the first few days.

### Reports to use

Open the verified property and use these reports. Names in the product can move slightly; the official help pages below use Google's names.

| What you want | Where to look |
| --- | --- |
| Total clicks from Google Search | Performance. Clicks are visits from a Google search result |
| Impressions | Performance. An impression is a time the site appeared in a search result |
| Average CTR | Performance. CTR is clicks divided by impressions |
| Average position | Performance. A smaller number is closer to the top of the results |
| Search queries | Performance, then the Queries table |
| Top pages | Performance, then the Pages table |
| Indexing problems | Page indexing (Google has also called this Coverage). Look for errors and for pages that are excluded |
| A single URL | URL Inspection. Paste the full `https://attacticalsolutions.com/...` address |
| Sitemap status | Sitemaps |
| Mobile usability and page experience | Page experience and Core Web Vitals, when those reports are shown for this property. Google has folded some of these into other reports, so use whatever experience or Core Web Vitals report the property shows |
| Manual actions or security issues | Security & Manual Actions. A healthy site has none |

Help pages:

- [Performance report](https://support.google.com/webmasters/answer/7576553)
- [Page indexing report](https://support.google.com/webmasters/answer/7440203)
- [URL Inspection](https://support.google.com/webmasters/answer/9012289)

### What is already in place on the pages

Each public page has its own title, its own meta description, a canonical URL on `https://attacticalsolutions.com/`, one H1, `lang="en"`, a mobile viewport tag, Open Graph and Twitter card tags, and `index, follow`. The large photographs are decorative backgrounds, so their alt text is empty on purpose. The words of the page are in the headings next to them. Do not stuff keywords into those alt attributes.

Structured data (JSON-LD) describes only facts already on the site: the organization name, the public email and phone, the service pages, and the website. It does not include an address, opening hours, reviews, ratings, social profiles or certifications, because the pages do not state those. There is no breadcrumb trail on the pages, so there is no breadcrumb schema.

### Monthly review

Once a month, signed in as an owner or a full user:

1. Open Performance for the last 28 days and compare it with the previous period. Note clicks, impressions, average CTR and average position.
2. Read the top queries and top pages. Note a query the site should answer but does not have a page for. Do not invent a page that describes a service the company does not offer.
3. Open Page indexing. Investigate errors first. "Discovered – currently not indexed" on a new site can simply mean Google has not chosen to index it yet.
4. Open Sitemaps and confirm `sitemap.xml` was fetched successfully.
5. Open `https://attacticalsolutions.com/robots.txt` and the sitemap URL and confirm both load.
6. Check Security & Manual Actions.
7. If a report about page experience or Core Web Vitals is available, check it for mobile failures.
8. Use URL Inspection on the homepage if indexing looks wrong. Request indexing only after the live page is the page you intend.
9. Write down what you found and any page you changed, including the new `lastmod` date.

Indexing is Google's decision. Submitting a sitemap and requesting indexing asks Google to look. It does not guarantee a ranking.

## 7. Google Search Console ownership and handover

Never share a Google password. Access is granted to the other person's own Google account email.

There are two kinds of owners, and they have the same controls inside Search Console. The difference is how they proved ownership. Google's description is [Manage owners, users, and permissions](https://support.google.com/webmasters/answer/7687615).

- **Verified owner.** This person proved ownership with a token on the site, such as the HTML meta tag or a DNS TXT record. The property needs at least one verified owner. If the last verified owner is lost, other people can lose access.
- **Delegated owner.** An existing owner adds this person as an owner from Users and permissions. They did not place their own token. They can manage the property, including users. Their access still depends on the property keeping a verified owner.
- **Full user.** Can see all reports and can do day-to-day tasks such as submitting a sitemap and inspecting URLs. A full user cannot add or remove users and cannot manage ownership.
- **Restricted user.** Can view most reports and can do less. This is too limited for the person who will run the site.

### Initial setup

1. The current administrator signs in with their own Google account.
2. They add the URL-prefix property `https://attacticalsolutions.com/`.
3. They copy the HTML tag Google provides and publish it in `index.html`, as described above.
4. They click Verify. They are then a verified owner.
5. If they can edit DNS, they also add and verify the Domain property `attacticalsolutions.com`, and they leave the TXT record in place.

### Adding the future owner

1. Ask the future owner for the email address of their Google account. They must be able to sign in to that account. You cannot add an address that is not a Google account.
2. The current owner opens Search Console and selects the property.
3. Open **Settings**, then **Users and permissions**.
4. Click **Add user**.
5. Enter their Google account email.
6. While they are learning the reports and will not change users, **Full** is enough.
7. When they are ready to manage the property, including adding other people, add them as an **Owner**. That makes them a delegated owner. Do this for both the URL-prefix property and the Domain property if both exist.

A delegated owner is the right management role. It is not a substitute for their own verification token. Do that next, before the original administrator leaves.

### Independent verification

The future owner should become a verified owner with their own token, so the business does not depend on one person's Google account.

1. The future owner signs in to Search Console with their own account. They should already see the property if they were added.
2. They open ownership verification for the property (Settings, or the verification screen Google shows).
3. They choose the HTML tag method and copy **their** tag. The code will differ from the first administrator's code.
4. Someone with access to this repository pastes that second meta tag in `index.html`, inside `<head>`, on its own line next to the first tag. Do not delete the first tag yet.
5. Publish to `main` and wait for the deploy.
6. View the source of `https://attacticalsolutions.com/` and confirm both `google-site-verification` tags are present.
7. The future owner clicks **Verify** while signed in as themselves.
8. In Users and permissions, confirm they are listed as a verified owner.

For the Domain property, they can add a second DNS TXT record with the value Google gives their account. Keep the existing TXT record until their record is verified.

Keep at least one verified owner at all times. Google's help page says that if the only verified owner leaves, you should verify ownership again to keep access.

### Final handover

Before the original administrator steps away, confirm all of the following:

- The future owner can open the property in Search Console while signed in as themselves.
- The future owner is a verified owner, with their own meta tag or DNS TXT record still published.
- Their permission is Owner, not only Full user, if they will manage people and settings.
- They can open the GitHub repository. See the next section.
- The Google account password was not shared. Other accounts (domain registrar, DNS, email, Vercel if it is still in use) are handed over separately, also without sharing passwords. Add the new person at each service, then remove the old person after the new person has signed in successfully.
- Remove the original administrator's verification tag or DNS record only after the new verified owner is confirmed, and only if the original person should no longer be an owner. Removing the token removes that verified-owner method.

## 8. GitHub collaborator handover

The repository is [erezoren/A-T-SOLUTIONS](https://github.com/erezoren/A-T-SOLUTIONS). The future website owner needs a free GitHub account.

### Invite them

1. Sign in as someone who administers the repository.
2. Open the repository, then **Settings**, then **Collaborators** (wording can also appear as Access).
3. Click **Add people** and enter their GitHub username or the email on their GitHub account.
4. Choose a role. GitHub's list for a personal repository is Read, Triage, Write, Maintain and Admin. The official explanation is [Permission levels for a personal account repository](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-access-to-your-personal-repositories/permission-levels-for-a-personal-account-repository).
   - **Read** — they can look at the code and cannot change it.
   - **Write** — they can edit the files and push. That is enough to publish page changes if they are allowed to update `main`.
   - **Admin** — they can also manage GitHub Pages, the custom domain, and other collaborators. Choose Admin when this person is taking over website management.
5. They receive an email from GitHub and accept the invitation. Invitations expire if they are ignored, and you can send a new one.
6. After they accept, they sign in and open `https://github.com/erezoren/A-T-SOLUTIONS`. Confirm they can see `index.html` and this README. Ask them to make a tiny test change on a branch, or to confirm with you that the Settings pages they need are visible, before you treat the handover as done.

Instructions from GitHub: [Inviting collaborators to a personal repository](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-access-to-your-personal-repositories/inviting-collaborators-to-a-personal-repository).

### Transfer the repository itself

Invite them as a collaborator first. Transfer the repository only when the GitHub account that owns the business should change.

1. The new owner needs a GitHub account.
2. In the repository, open **Settings**, then **General**.
3. Under **Danger zone**, choose **Transfer ownership**.
4. Follow GitHub's confirmation steps. The new owner must accept the transfer.
5. After the transfer, check that GitHub Pages still serves `https://attacticalsolutions.com/`, that the `CNAME` file is unchanged, and that **Enforce HTTPS** is still on.

GitHub's guide: [Transferring a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository).

A transfer does not move the domain registration or the Google account. Those stay where they are until you hand them over in their own services.

## 9. Troubleshooting

### Google verification failed

Follow the table in [Google Search Console setup](#3-google-search-console-setup). The usual cause is that the live homepage source does not contain the exact tag, or the property URL is not `https://attacticalsolutions.com/`.

### Sitemap not found

Open `https://attacticalsolutions.com/sitemap.xml`. A 404 means the latest `main` deploy did not include `sitemap.xml`, or you are looking at a different host. Submit `sitemap.xml` on the property `https://attacticalsolutions.com/`, not on the Vercel or `github.io` host.

### Pages are not indexed

Verification and a sitemap do not force Google to index a page. In URL Inspection, look at the canonical URL Google chose and at whether the page is blocked. Confirm the page's robots meta tag says `index, follow` and the canonical URL starts with `https://attacticalsolutions.com/`. New pages can wait days or longer.

### Canonical URLs are wrong

Every public page should point at itself on `https://attacticalsolutions.com`. The homepage canonical is `https://attacticalsolutions.com/` (with the slash). `https://attacticalsolutions.com/index.html` is the same file and also returns successfully; its canonical tag points at the slash URL, and the sitemap lists the slash URL only. Do not change canonicals to the Vercel address or the `github.io` address. Those are not the production URL.

### robots.txt is blocking pages

The published file allows `/`. If Google reports that a page is blocked by robots.txt, open `https://attacticalsolutions.com/robots.txt` and remove the rule that matches that page. Do not block `/assets/`, because the CSS, JavaScript and images live there.

### GitHub Pages deployment failed

Open **Actions**, select the failed **Deploy static content to Pages** run, and read the error. Confirm the workflow file is on `main`. Confirm `CNAME` contains only `attacticalsolutions.com`. A failed run means the previous successful deployment is still the live site.

### The production URL looks wrong

The production URL is `https://attacticalsolutions.com/`. GitHub Pages is configured with that custom domain, and HTTPS is enforced.

`https://a-t-solutions.vercel.app/` has also responded with the same homepage. Canonical tags on the pages point at `attacticalsolutions.com`, which tells Google which copy is the main one. The Vercel copy should be redirected to `https://attacticalsolutions.com/` or taken offline, in the Vercel project settings. This repository does not publish through Vercel. Turning that project off, or adding a redirect there, is a separate step in the Vercel account.

## 10. Official resources

Google:

- [About Search Console](https://search.google.com/search-console/about)
- [Add a website property](https://support.google.com/webmasters/answer/34592)
- [Verify ownership, including the HTML tag and DNS TXT methods](https://support.google.com/webmasters/answer/9008080)
- [Owners, users and permissions](https://support.google.com/webmasters/answer/7687615)
- [Submit a sitemap](https://support.google.com/webmasters/answer/183668)
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Structured data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Rich Results Test](https://search.google.com/test/rich-results)
- [Schema Markup Validator](https://validator.schema.org/)

GitHub Pages:

- [GitHub Pages documentation](https://docs.github.com/en/pages)
- [About custom domains and GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages)
- [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [Inviting collaborators](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-access-to-your-personal-repositories/inviting-collaborators-to-a-personal-repository)
- [Repository permission levels](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-access-to-your-personal-repositories/permission-levels-for-a-personal-account-repository)
- [Transferring a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository)

## 11. Handover checklist

Use this when a new person takes over. Tick each line only after you have seen it work.

- [ ] The new person can open `https://attacticalsolutions.com/` and the English, Hebrew, Spanish and French pages.
- [ ] They can sign in to GitHub and open `erezoren/A-T-SOLUTIONS`.
- [ ] Their GitHub role is Admin if they will manage the site, or Write if they will only edit pages.
- [ ] They have accepted the collaborator invitation.
- [ ] They know `main` is the branch GitHub Pages publishes, through **Deploy static content to Pages**.
- [ ] They know the production URL is `https://attacticalsolutions.com/` and that the Vercel address is not the canonical site.
- [ ] `CNAME` still contains `attacticalsolutions.com`, and HTTPS is enforced in GitHub Pages.
- [ ] They have their own Google account for Search Console. Nobody shared a password.
- [ ] They were added under Settings > Users and permissions.
- [ ] Their role is Owner when they are ready to manage the property. Full user is only a stepping stone.
- [ ] Their own `google-site-verification` meta tag is published in `index.html` and visible in the live homepage source.
- [ ] They clicked Verify in their own Google account and Search Console shows them as a verified owner.
- [ ] The Domain property is verified with DNS if the business controls the domain, and the TXT record is still in DNS.
- [ ] At least one verified owner will remain after the original administrator leaves.
- [ ] `https://attacticalsolutions.com/sitemap.xml` loads and has been submitted in Search Console.
- [ ] `https://attacticalsolutions.com/robots.txt` loads and still allows crawling.
- [ ] They know to update `sitemap.xml` `<lastmod>` when a page changes, and to add a new public page to the sitemap and the navigation.
- [ ] The domain registrar, DNS, and the public contact email are documented separately and handed over in those services.
- [ ] The Vercel project is redirected or closed, or the new owner knows it is a leftover copy.
- [ ] The GitHub repository website link points at `https://attacticalsolutions.com/`.
