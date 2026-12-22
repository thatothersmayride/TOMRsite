# TOMR website rebuild: project brief

## Goal
Rebuild **thatothersmayride.com** (That Others May Ride, TOMR) as a static site I own. It's currently on Squarespace, and I'm leaving so I stop paying for the website plan ($276/yr now, going to $331/yr at the May 2027 renewal). The new site should look and read like the current one, load fast and need no upkeep.

## Decisions already made
- **Host: Cloudflare Pages, free plan.** It has unlimited bandwidth, and the site is mostly photos. You can deploy by drag-and-drop ("Upload assets") or from a GitHub repo.
- **Domain:** thatothersmayride.com stays registered at Squarespace Domains ($15/yr, renews in early March). Point DNS at Cloudflare Pages. **Decided 2026-12-13:** after cutover, transfer the domain registration to Cloudflare Registrar (step 7), before the March renewal.
- **Plain HTML/CSS with minimal JS.** No framework or build step unless there's a real need. I'm not a web developer, so it should be easy for me to edit text later.
- **Keep every existing URL**, because I run a **Google Ads campaign** that points at these pages and they're indexed by Google: `/`, `/about`, `/photos`, `/testimonials`, `/sponsors`, `/contact`, `/donate`. Use `about.html` etc. with clean URLs, or folders with `index.html`. Either way, `/about` must resolve with no redirect chain. `/cart` can 404 or redirect to `/`.
- **Keep the SEO page titles** (listed below) and write a meta description for each page. Add Open Graph tags, a sitemap.xml, robots.txt, and a nonprofit JSON-LD block (name, EIN, URL, Grand Junction, CO).

## Step 1: images (already downloaded) + check the live site
All 79 site images are already in `/images`, at full size (2500px) and sorted into folders by page: brand, home, about, photos, testimonials, sponsors, contact, donate. The Photos page links to two galleries, `field` ("Photos From the Field", /photos/project-one-f5w4d-4j8ds) and `military` ("Military Photos of TOMR Veterans", /photos/new-portfolio-item). Keep both gallery URLs working, because they're existing indexed URLs. Check the live site to see which image goes where and to confirm nothing is missing:
- **Image placement**: the source images are on `images.squarespace-cdn.com/content/v1/6468059701f0ac7ac9cdb4d2/...`, and you get the largest version with `?format=2500w`. Squarespace lazy-loads them, so read the `data-src` and `data-image` attributes, not just `src`. The Photos and Sponsors pages are mostly images (gallery plus sponsor logos), so get all of them.
- The logo: `that+others+may+ride+camo+complete.png`.
- The fonts and colors in use. The headings look like Poppins, bold and white, set over a full-width hero photo of red-rock desert.
- Optimize the images in `/images`: convert them to WebP (keep a JPG fallback only if needed), resize to a 2000px max width, and lazy-load everything below the fold.

## What can't carry over from Squarespace (replacements)
- **Donations:** already handled by Zeffy, which isn't tied to Squarespace. Every Donate button goes to `/donate`, and the button on `/donate` goes to:
  `https://www.zeffy.com/en-US/donation-form/f4b596b1-0f46-4a77-8e89-1ab865b230e6`
  You can embed the Zeffy form on `/donate` or link to it.
- **Newsletter signup (Contact page):** Squarespace Email Campaigns goes away. I have about 25 subscribers, and I'll export them from Squarespace myself. Use a free signup option, such as a Zeffy or Mailchimp/Buttondown embed, or a Cloudflare Pages Function that emails me. Ask me which one.
- **Contact:** email `thatothersmayride@gmail.com` (mailto link is fine). A simple contact form is optional, for example Formspree free, or a Pages Function.
- **Social links:** Instagram https://www.instagram.com/thatothersmayride/ and Facebook group https://www.facebook.com/groups/1483621625204644/
- **Analytics:** add Cloudflare Web Analytics (free). If the current site has a Google Ads or Google tag (gtag / AW- conversion ID), **find it in the live page source and carry it over**, so ad conversion tracking keeps working, especially on Donate clicks.

## Site structure and navigation
Header: logo on the left. Nav: Home · About TOMR · Photos · Testimonials · Sponsors · Contact · Donate (Donate styled as a button). It must work well on phones, because most ad traffic is mobile.
Footer: 501(c)(3) · EIN 92-3027457 · Grand Junction, CO · email · social icons · Donate.

Page titles (keep them):
- `/`: That Others May Ride
- `/about`: About TOMR | Veteran-Founded Nonprofit for Outdoor Rehabilitation — That Others May Ride
- `/testimonials`: Veteran Testimonials | That Others May Ride | Real Stories of Healing — That Others May Ride
- `/sponsors`: Our Sponsors | Support Veterans | That Others May Ride — That Others May Ride
- `/contact`: Contact That Others May Ride | Veteran Nonprofit | Grand Junction, CO — That Others May Ride
- `/donate`: Donate | Fund a Veteran's Ride | That Others May Ride 501(c)(3) — That Others May Ride
- `/photos`: get it from the live page

## Page content (copied from the live site, Dec 2026)
Use this text as written. Fix "501©(3)" to "501(c)(3)" everywhere, and fix obvious typos ("with with", "go the Veteran").

### Home (/)
Hero: **That Others May Ride**. Subhead: *Veteran-Founded 501(c)(3) · 100% of Donations Go to the Veteran*. [Donate] button.

Featured quote: "…My time with TOMR was exactly that, the thing that is missing. The opportunity to be completely yourself no reservations, surrounded by the only people who can understand. This is the real therapy." –Travis, USAF. [More Testimonials] button.

Body:
That Others May Ride (TOMR) is a veteran-founded 501(c)(3) nonprofit dedicated to veteran mental health and rehabilitation through outdoor adventure therapy. We organize multi-day dirt bike expeditions across the American West for veterans struggling with PTSD, the transition to civilian life, and the emotional isolation that follows military service.

TOMR is one of the only veteran nonprofits in the country using dirt bike therapy — structured off-road riding as a form of outdoor adventure therapy for veterans. The combination of physical challenge, focus, and brotherhood on the trail produces real, measurable improvements in veteran mental health. If you're looking to donate to a veteran mental health program, TOMR puts 100% of your gift directly on the trail.

Suicide is the second leading cause of death among veterans under 45. We're fighting that statistic — one ride at a time. Your donation to this veteran charity provides a unique form of outdoor therapy: purpose, adversity, and brotherhood on the trail. This is veteran PTSD therapy without a waiting room — just open desert, brotherhood, and the sound of engines.

100% of every dollar donated goes directly to supporting a veteran's ride. We are a zero overhead veteran nonprofit — $100 covers fuel and meals for one veteran on a 5-day ride. Your donation makes a direct, measurable difference.

Two cards: **Our Organization**, "Find out about TOMR and our mission." [LEARN MORE → /about] · **Take Action** [LEARN HOW YOU CAN HELP → /donate]
Images on Home: IMG_1548.jpg, zach riding.jpg, plus the hero photo.

### About (/about)
**About Us: That Others May Ride**

**Co-Founder, Tim Nix.** SSgt Tim Nix served in USAF Special Tactics from 2009 to 2017 in the Special Reconnaissance (SR) career field with one deployment to OEF (Afghanistan). Tim's military achievements include the Jerome Bennett Award for teamwork and the John Chapman Award for superior teamwork and leadership. Tim is now running TOMR as well as serving as a firefighter in western Colorado.

**Co-Founder, Chris Lewis.** SSgt Chris Lewis served in USAF Special Tactics from 2009 to 2018. He was an accomplished Combat Controller and JTAC (Joint Terminal Air Controller) with multiple deployments to Syria, Iraq and Afghanistan. Chris's military achievements include the Silver Star and the Bronze Star. Additionally, Chris was awarded the George Van Cleave Award by the USO for superior leadership. Chris now splits his time with TOMR and his family's boat building business.

Photo caption: TOMR founders Chris and Tim at Bagram Air Base, Afghanistan in 2014

**Why We Were Formed**
Many civilians are unaware of the unique mental health challenges veterans face when separating from military service and returning to civilian life. Veterans leaving active duty often feel an emotional void — removed from their mission, their teammates, and the only identity they've known.

Veteran suicide is a national crisis. Suicide is the 2nd leading cause of death among veterans under the age of 45. 125,000 veterans have died by suicide since 2001. Veterans are 57% more likely to die by suicide than civilians.

This is unsatisfactory. Our friends are taking their lives every day. To help combat veteran suicide and support veteran mental health, we formed That Others May Ride — a 501(c)(3) veteran nonprofit and outdoor therapy organization, founded by Air Force Special Operators who share a love of dirt biking. Your donation to TOMR directly funds veteran rehabilitation and saves lives.

Research consistently shows that outdoor activity is one of the most effective tools for improving veteran mental health. Studies on veterans and outdoor therapy programs have found significant reductions in PTSD symptoms, depression, and anxiety.

Three feature blocks:
- **Reduces PTSD Symptoms:** Veterans who participate in structured outdoor activities report meaningful reductions in PTSD symptoms. The physical challenge, focus, and shared experience of navigating difficult terrain mirrors the demands of military service — giving veterans a healthy outlet for stress and hypervigilance.
- **Rebuilds Purpose and Identity:** One of the hardest parts of transitioning to civilian life is losing the sense of mission and identity that comes with military service. Outdoor adventure therapy for veterans restores that sense of purpose by providing real challenges that demand teamwork, resilience, and leadership.
- **Restores Brotherhood:** Veteran isolation is a silent crisis. Peer support is one of the most powerful protective factors against veteran suicide. TOMR creates the conditions for genuine human connection — the same brotherhood veterans had in uniform, rebuilt on the trail.

Since 2019, TOMR has been guiding veterans on dirt bike adventures and outdoor therapy expeditions throughout the American West. Research shows that outdoor activity is one of the most effective tools for improving veteran mental health, reducing PTSD symptoms, and rebuilding a sense of purpose after military service.

When a veteran separates from the military, the operational void is left wide open. Depression, isolation, and suicidal ideation can fill that space. TOMR fills it instead with purpose, adversity, and brotherhood on the trail. Our veteran rehabilitation program rebuilds camaraderie and promotes healing for veterans who struggle with the wounds of war and the emotional stress of transitioning to civilian life.

We plan, organize, and execute multi-day dirt bike and off-road adventures for veterans across the American West. Our trips are roughly nine days long. All of this being accomplished in the vast and beautiful outdoors — because nature heals, and so does brotherhood.

*These things we do, that others may ride.*

**How You Can Help Our Mission**
Historically, these trips were entirely self funded. As the number of participants has swelled, we identified a need to acquire funding through alternative sources. With outside funding, we'll have the ability to provide this service to Veterans who need it most. [LEARN HOW YOU CAN HELP → /donate]

### Testimonials (/testimonials)
**Testimonials:** Hear from some of the Veterans that we've supported

- "My first trip with TOMR was to Michigan's beautiful Upper Peninsula. As a lifelong rider, I was excited to explore new terrain, but the true impact came from the camaraderie. What started as a simple vacation became the decompression I didn't realize I needed. The focus on riding cleared my head, while the group dynamic created space to connect without judgment. For veterans, that blend of challenge and belonging is powerful—it's a reminder we're not alone. From this experience, I gained peace of mind, lasting friendships, and a renewed sense of purpose." –Keegan, US Navy
- "Everyone says it before you separate. 'You're going to miss the brotherhood.' Of course I didn't figure I would be some exception to that, but as a mentally rock solid dude I never expected to get hit the way I did. Brotherhood is just such a blanket term that has so many layers the civilian world can never touch. My time with TOMR was exactly that, the thing that is missing. The opportunity to be completely yourself no reservations, surrounded by the only people who can understand. This is the real therapy." –Travis, USAF
- "As a SOF veteran, there are so few opportunities to connect with people who shared our experiences. Trips like this one afforded us the opportunity to talk, laugh, and connect with one another again, but most importantly, feel that bond of friendship and camaraderie again. This is/was truly an environment where we could be ourselves, open up about our life, and experience some of the most amazing wilderness the world has to offer. I'm truly grateful for the opportunity to go on this trip. And I can't wait to meet up with my brothers again on the next one." –Zach, USAF
- "As veterans, we understand how important camaraderie and brotherhood is and you get that when riding with TOMR. This is important to me and provides a good mental reset that is much needed in civilian life. You will walk away from a trip with a fulfilled sense of adventure, lasting memories, and possibly even life long friends. My ride with TOMR was easily one of the best experiences of my life and I hope to see you on the next trip!" –Brandon, US Army
- "It's important for veterans to know that we can be out of the service and not lose the friendship and fellowships of that community. TOMR helped remind me of the good parts of my military experience." –Joe, USAF
- "These opportunities have been excellent ways to reconnect with fellow veterans and friends. Not only the reconnection with friends, but these trips provide the necessary breaks from daily stressors and have been helpful in my ability to recenter priorities. Being able to share stories and experiences in a familiar environment with like minded veterans has been vital during my transition from active duty to civilian life." –Brennan, USAF
- "The most invaluable part of the trip though is the caliber of individuals that I got to spend it with. The experiences these guys have had in their lives and their willingness to share them is unbelievable. It all reminded me of how incredible the friends are that I've made while doing this job, and how beneficial their support is to me." –Jared, USAF

[Donate]

### Photos (/photos)
A gallery: scrape every image from the live page. Build a responsive grid with a simple lightbox (vanilla JS, no library).

### Sponsors (/sponsors)
**Our Sponsors:** the content is logos and images. Scrape them, and keep any links the logos point to.

### Contact (/contact)
**Contact.** Subscribe: "Sign up with your email address to receive news and updates." [Sign Up] "We respect your privacy." (replacement decided above)
"Contact us today." Email: thatothersmayride@gmail.com. Social: Instagram, Facebook.

### Donate (/donate)
Banner line: **$100 donation = Fuel and Meals for one Veteran on a 5-day ride. 100% of your donation goes to the Veteran.** (On Squarespace this scrolls as a marquee. A static banner is fine.)

Your donation allows us to provide rehabilitation and sustainment to Veterans of the Armed Forces.
We are a ZERO overhead organization. 100% of donations go to the Veteran.

Your donation will be applied toward the Veteran's: **Food · Motorcycle fuel**
We are working toward the capability to provide: **Pre and post-trip lodging · Travel reimbursement**

✓ 501(c)(3) Nonprofit · EIN 92-3027457 · Zero Overhead — Every Dollar Reaches a Veteran

[Donate → Zeffy link above]

## Cutover plan (do this in order, don't skip ahead)
1. Build the site and preview it locally. I review it.
2. Deploy to Cloudflare Pages and check it on the `*.pages.dev` URL, on both phone and desktop.
3. Before touching DNS: export the newsletter subscribers from Squarespace, and save the Google Ads tag ID.
4. Add the custom domain in Cloudflare Pages (both `thatothersmayride.com` and `www`). Walk me through the DNS records to change in Squarespace Domains, step by step. Don't disturb any existing MX/email records.
5. Confirm HTTPS works on both hostnames and that every old URL loads. Then check Google Ads final URLs and resubmit the sitemap in Google Search Console (the site is already verified there).
6. Only then cancel the Squarespace **website** plan, not the domain. The plan renews May 25, 2027.
7. Transfer the domain registration from Squarespace to Cloudflare Registrar (about $10–11/yr) **before the early-March renewal**. DNS must already be on Cloudflare. Unlock the domain in Squarespace, copy the transfer code, start the transfer in Cloudflare (Domain Registration → Transfer), and approve the confirmation email. The site stays up throughout. It costs money, so confirm with me before starting.

## Status (Dec 22, 2026)
- Steps 1–5 done. Pages project `tomrsite` deploys from this repo's `main` branch (output folder `site`), with thatothersmayride.com and www as custom domains. DNS is on Cloudflare. Sitemap resubmitted in Search Console (property https://www.thatothersmayride.com/).
- Step 6 done: the Squarespace website plan cancels May 25, 2027. Last invoice #236027313 (May 25, 2026, $278). A refund request for the unused ~163 days (~$124) was sent to Squarespace support Dec 17; they refunded $120.23 on Dec 18 (ticket 15025394); waiting on a reply to the TOMR Gmail.
- Step 7 done: the domain transfer to Cloudflare Registrar finished Dec 19, 2026. The registry lists Cloudflare as the registrar, expiring Mar 22, 2028. Squarespace no longer holds anything except the website plan until it lapses.
- Newsletter signup (functions/api/subscribe.js) isn't active: it needs RESEND_API_KEY + NOTIFY_EMAIL set in Pages. Low priority.
- Google Ads (account 635-797-8035, the free Ad Grants account): the campaign "Brand - That Others May Ride" (built Nov 27) had served almost nothing on Maximize conversions (no target), "Limited by search volume". **Dec 22, 2026:** bidding switched to Maximize clicks with a $2.00 max CPC (the Ad Grants cap); status "Eligible (Learning)". Budget still $52.69/day (grant allows ~$329). Tim doesn't want "veterans only" wording in ads (ads are for donations, don't isolate donors); none found in the 10 RSAs or campaign assets, asked Tim where he saw it. The conversion action "Donate page visit" is awaiting conversions; "Purchase" is misconfigured but unused.

## How I want to work
Explain each step in plain language. Ask before anything that costs money, changes DNS, or cancels anything.
