# Business verification readiness

What platforms ask of a developer's website, and where butov.dev stands.
Sources were read on December 30, 2026. Rules change, so open them again before
applying anywhere.

This is a review of the **website**. It isn't legal advice, and it can't predict
a platform's decision. Three separate things are involved:

|                      | What it means                                                | Where it stands                                                                 |
| -------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Website readiness    | The site is complete, honest and easy to review              | Ready                                                                           |
| Business eligibility | The operator is a type of applicant the platform accepts     | **Not established.** The site describes an individual, not a registered company |
| Platform approval    | The platform reviewed the account, the app and the documents | Not applied for                                                                 |

## The main finding

TikTok API for Business says the website must "be a company website, rather than
a personal website" and adds: "Currently, we are unable to onboard personal
accounts or individual developers." ([source][tt-business])

No website change fixes that. Calling the site a company without a registered
one would be a false statement. If TikTok API for Business is the goal, the
first step is a decision about a legal entity, with a professional's advice.
Then the site, the account and the documents should all use that exact name.

TikTok for Developers is a different program. It allows an individual to own an
app, though it says this is "not recommended for real app integrations"
([source][tt-create]). Its app review is described below.

## Website checklist

| Requirement                                             | Asked by                      | State                                                                |
| ------------------------------------------------------- | ----------------------------- | -------------------------------------------------------------------- |
| Public, working HTTPS site on an owned domain           | TikTok, Meta, Google, Apple   | Done                                                                 |
| Not only a landing page or a login page                 | TikTok                        | Done: products, development, about, support, contact                 |
| Relevant content without signing in                     | TikTok                        | Done                                                                 |
| Clear statement of who operates it                      | All                           | Done: header text, footer, About, Contact, both legal pages          |
| Real products with links to official sites              | All                           | Done: five products                                                  |
| Privacy Policy and Terms visible without opening a menu | TikTok                        | Done: footer of every page                                           |
| Direct contact for users                                | TikTok                        | Done: Contact and Support, by email                                  |
| Email on the website's own domain                       | TikTok, Apple (organizations) | Done: ruslan@butov.dev. Send yourself a test message before applying |
| No broken or non-HTTPS links                            | Meta                          | Done: checked on December 30, 2026                                   |
| No false or unproven company claims                     | All                           | Done: no company, team, customer, revenue or rating claims           |
| Legal name matches documents exactly                    | Meta, TikTok                  | **Owner:** depends on the applicant                                  |

## What a website can't satisfy

- **Company status.** See the main finding above.
- **Tax and registration documents.** TikTok's list for the United States asks
  for an IRS document showing the EIN and legal name, such as CP 575 or 147C.
  It doesn't accept a state license, and it doesn't say how sole proprietors
  should apply. ([source][tt-docs])
- **Matching records.** Meta compares the details with the legal entity's
  records. ([source][meta-details])
- **D-U-N-S number.** Apple and Google ask organizations for one. Individual
  accounts don't need it. ([source][apple-enroll])
- **A live app.** TikTok's app review expects iOS and Android apps to be
  published already. Holo Guru, Split Guru, TradingSims and Cube Solver aren't
  in the stores yet. ([source][tt-review])
- **A real integration.** TikTok wants a working product for a wide audience.
  "A utility tool to help upload contents to the account(s) you or your team
  manages" is listed as not acceptable, and posts from unaudited apps stay
  private. ([source][tt-sharing])
- **Identity checks and a demo video**, where the platform asks for them.

## Before applying to TikTok

1. Choose the program: API for Business (companies) or TikTok for Developers.
2. Decide which website the app belongs to. For a Holo Guru integration, that is
   probably hologuru.app, whose name matches the app. butov.dev then shows who
   is behind it.
3. Verify the domain with the DNS record or signature file TikTok provides.
4. Use the same app name, icon, operator name and links in every place.
5. Update the app's privacy policy to describe the TikTok data it will use.
6. Prepare a demo video of the real integration.

## Legal text

The [Privacy Policy](../src/app/privacy/page.tsx) and
[Terms of Use](../src/app/terms/page.tsx) are drafts that describe how the site
works today. **The owner should review both**, with a lawyer if the site will
support a business application. Points to decide:

- **Email.** The policy says messages are kept only as long as the conversation
  or a legal obligation needs. Confirm that this is what happens, or change it.
- **Hosting.** It says Vercel processes technical request data and that no
  analytics are used. On December 30, 2026 the Vercel project had Web Analytics
  off, and the live pages loaded no analytics script. Check again before
  turning on either Web Analytics or Speed Insights.
- **Demos.** Both pages describe the playable demos: they run in the browser,
  record nothing, load pictures only from this website and use made-up data. Update them if a demo changes
  that.
- **Governing law.** The terms don't name one, because that is the owner's
  choice.
- **Ownership.** The terms say the names, icons and screenshots belong to the
  operator unless stated otherwise. Confirm this for every product.
- **Operator.** About, Contact and both legal pages say the operator is an
  individual. If a legal entity ever runs a product, change all of them.
- **Liability.** The warranty and liability wording is short and general.
- **Date.** Set `legalUpdated` in `src/content/site.ts` to the publishing date.

Update the Privacy Policy before adding analytics, a form, an embed or any other
third party. Each app keeps its own policy; this site only links to them.

## Copy to confirm

The text about how the apps are made, on Home, Development and About, is written
in the owner's voice but was drafted from public sources. Read it once and
change anything that doesn't sound right or isn't true.

## Gaps in the products

| Product      | Gap                                                                                  |
| ------------ | ------------------------------------------------------------------------------------ |
| Holo Guru    | The website doesn't name its developer                                               |
| Mahjong Guru | No terms page on the website                                                         |
| TradingSims  | Uses an address on another domain, ruslan@butov.dev                                  |
| Cube Solver  | The privacy page says "Contact email to be added". There is no support or terms page |

## Recommended changes on product websites

Reviewers compare sites. A link in both directions shows that butov.dev and the
products belong together. None of these changes is part of this repository.

### hologuru.app

1. In the footer: "Holo Guru is developed and published by
   [Ruslan Butov](https://butov.dev)."
2. On the support or about page, link to
   <https://butov.dev/products/holo-guru>.
3. In the privacy policy and terms, name the operator: "Holo Guru is operated by
   Ruslan Butov, an independent developer in California, United States."
   Have the wording reviewed with the rest of those documents.
4. In structured data, set the app's `author` and `publisher` to a `Person`
   named Ruslan Butov with `"url": "https://butov.dev"`.
5. Use the same developer name in the App Store and Google Play.
6. Add hologuru.app as the link in the TikTok, Instagram and YouTube profiles.

### Other sites

- **mahjongguru.app, splitguru.app, tradingsims.app:** the same footer line and
  a link to the product's page on butov.dev.
- **mahjongguru.app:** add terms, or state that Apple's standard license
  agreement applies.
- **cubesolver.butov.dev:** add a contact address to the privacy page and a
  support page.

[tt-business]: https://business-api.tiktok.com/portal/docs/register-as-a-developer/v2.0
[tt-create]: https://developers.tiktok.com/doc/getting-started-create-an-app
[tt-review]: https://developers.tiktok.com/doc/app-review-guidelines
[tt-sharing]: https://developers.tiktok.com/doc/content-sharing-guidelines
[tt-docs]: https://ads.tiktok.com/resources/help/article/acceptable-documents-for-business-verification?lang=en
[meta-details]: https://www.facebook.com/business/help/2058515294227817
[apple-enroll]: https://developer.apple.com/programs/enroll/
