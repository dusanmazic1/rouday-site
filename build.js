// Builds the static Rouday site (GitHub Pages). Run: node build.js
// Each page is written to <slug>/index.html so URLs stay extension-less
// (rouday.com/privacy). Edit the page bodies below, then rebuild.
const fs = require('fs')
const path = require('path')

const SUPPORT = 'support@rouday.com'
const OWNER = 'Dušan Mazić'
const EFFECTIVE = '24 December 2026'
const PRIVACY_EFFECTIVE = '24 December 2026'

const NAV = [
  ['/support/', 'Support'],
  ['/privacy/', 'Privacy'],
  ['/terms/', 'Terms'],
]

function layout({ slug, title, description, body, image = 'share.png', robots }) {
  const nav = NAV.map(([href, label]) =>
    `<a href="${href}"${href === `/${slug}/` ? ' aria-current="page"' : ''}>${label}</a>`).join('')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${robots ? `<meta name="robots" content="${robots}">\n` : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="Rouday">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="https://rouday.com/${slug ? slug + '/' : ''}">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:image" content="https://rouday.com/${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header><div class="bar"><a class="logo" href="/">Rou<span>day</span></a><nav>${nav}</nav></div></header>
<main>
${body.trim()}
</main>
<footer><div class="bar">© 2026 ${OWNER} · <a href="mailto:${SUPPORT}">${SUPPORT}</a></div></footer>
</body>
</html>
`
}

const bugMailto = `mailto:${SUPPORT}?subject=${encodeURIComponent('Bug report')}&body=${encodeURIComponent(
  'What happened:\n\n\nWhat you expected instead:\n\n\nSteps to reproduce:\n1.\n2.\n\nPhone model and OS version:\nRouday version (Profile → Settings, at the bottom):\n',
)}`
const deleteMailto = `mailto:${SUPPORT}?subject=${encodeURIComponent('Delete my account')}&body=${encodeURIComponent(
  'Please delete my Rouday account and all associated data.\n\nUsername (optional):\n',
)}`

const pages = [
  {
    // Invitation links: rouday.com/add/#<code>. The code stays in the visitor's browser.
    slug: 'add',
    title: "Let's do daily challenges together on Rouday",
    description: 'One small challenge a day, and a friend to do it with. Tap to add me.',
    image: 'invite.png',
    robots: 'noindex',
    body: `
<section class="invite">
  <img src="/invite.png" width="1200" height="630" alt="Two Rous next to each other: let's do daily challenges together">
  <h1>You're invited!</h1>
  <p>Your friend wants to do small daily challenges with you.</p>
  <div id="with-code" hidden>
    <a class="btn" id="open">Open in Rouday</a>
    <p class="meta">Friend's code</p>
    <p class="code" id="code"></p>
    <p class="meta">New here? Install Rouday, make an account, then come back and tap the button. You can also type the code in under Friends, Add.</p>
  </div>
  <p class="meta" id="no-code">This link has no friend's code in it. Ask your friend to send it again.</p>
  <div class="card">Rouday is coming soon to the App Store and Google Play.</div>
</section>
<script>
function show() {
  var code = location.hash.slice(1).toLowerCase(), ok = /^[a-z0-9]{4,20}$/.test(code)
  document.getElementById('with-code').hidden = !ok
  document.getElementById('no-code').hidden = ok
  if (!ok) return
  document.getElementById('code').textContent = code
  document.getElementById('open').href = 'routiq://add-friend/' + code
}
show()
addEventListener('hashchange', show)
</script>
`,
  },
  {
    slug: '',
    title: 'Rouday – a tiny new challenge every day',
    description: 'Rouday gives you one small, AI-picked challenge a day to break your routine, with Rou to keep you company.',
    body: `
<section class="hero">
  <h1>Break your routine, one small challenge a day.</h1>
  <p>Rouday picks a tiny daily challenge that fits your interests. Do it, keep your streak, and watch Rou grow with you.</p>
  <a class="btn" href="/support/">Get help</a>
  <a class="btn ghost" href="/privacy/">Privacy</a>
</section>
<div class="card">Rouday is coming soon to the App Store and Google Play.</div>
`,
  },
  {
    slug: 'support',
    title: 'Rouday support',
    description: 'Contact Rouday, report a bug, or get help with your account and subscription.',
    body: `
<h1>Support</h1>
<p class="meta">We usually reply within 2 business days.</p>

<div class="card">
  <h2 style="margin-top:0">Contact us</h2>
  <p>Questions, ideas or feedback: write to <a href="mailto:${SUPPORT}">${SUPPORT}</a>.</p>
  <a class="btn" href="${bugMailto}">Report a bug</a>
  <a class="btn ghost" href="mailto:${SUPPORT}">Send us a message</a>
  <p class="meta" style="margin:12px 0 0">Tip: in the app, <strong>Profile → Settings → Report a bug</strong> fills in your device and app version for you.</p>
</div>

<h2>Common questions</h2>
<h3>How do I cancel Rouday PRO?</h3>
<p>Subscriptions are managed by Apple or Google, not by us.
On iPhone: <strong>Settings → your name → Subscriptions → Rouday</strong>.
On Android: <strong>Google Play → profile icon → Payments &amp; subscriptions → Subscriptions → Rouday</strong>.
Cancelling stops the next renewal; PRO stays active until the end of the period you already paid for.</p>

<h3>I paid but don't have PRO</h3>
<p>Open the PRO screen in the app and tap <strong>Restore purchase</strong>, signed in with the same Apple ID or Google account you paid with. If it still doesn't work, email us.</p>

<h3>Can I get a refund?</h3>
<p>Payments go through Apple or Google, so refunds are handled by them: Apple at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, Google Play in your order history.</p>

<h3>My daily challenge notification doesn't arrive</h3>
<p>Check that notifications are allowed for Rouday in your phone settings and that Focus / Do Not Disturb isn't blocking them.</p>

<h3>How do I delete my account?</h3>
<p>See <a href="/delete-account/">Delete your account</a>.</p>
`,
  },
  {
    slug: 'delete-account',
    title: 'Delete your Rouday account',
    description: 'How to delete your Rouday account and the data associated with it.',
    body: `
<h1>Delete your Rouday account</h1>
<p class="meta">Rouday · developer: ${OWNER}</p>

<div class="card">
  <h2 style="margin-top:0">In the app (fastest)</h2>
  <p>Open Rouday → <strong>Profile</strong> → <strong>Settings</strong> (the gear at the top) → scroll to the bottom → <strong>Delete account</strong> → confirm. Your account is deleted immediately.</p>
</div>

<div class="card">
  <h2 style="margin-top:0">Without the app</h2>
  <p>Email us from the address you signed up with and we'll delete your account within 30 days and confirm by email.</p>
  <a class="btn" href="${deleteMailto}">Email a deletion request</a>
</div>

<h2>What gets deleted</h2>
<p>Your account (email and password), username, profile and preferences, your challenge history, notes and reactions, streak, XP, coins, Rou's items, friend connections and your notification token.</p>
<h2>What stays for a while</h2>
<p>Copies in backups, server logs and email logs expire within 30 days and crash reports within 90 days. Usage statistics, linked only to a random account ID and not to your name or email, expire within 12 months. If you reported someone or a challenge, the report stays, but no longer says who sent it.</p>
<p>A PRO subscription is <strong>not</strong> cancelled by deleting your account — cancel it in your Apple or Google account (<a href="/support/">see how</a>). Purchase records that Apple, Google and RevenueCat must keep for tax and accounting stay with them under their own policies.</p>
`,
  },
  {
    slug: 'privacy',
    title: 'Rouday privacy policy',
    description: 'What data Rouday collects, why, who processes it, and your rights.',
    body: `
<h1>Privacy policy</h1>
<p class="meta">Effective ${PRIVACY_EFFECTIVE}</p>

<p>This policy explains what data the Rouday app ("Rouday", "we") collects, why, who helps us process it and what your rights are. Rouday is developed and operated by ${OWNER}, Serbia, who is the controller of your personal data. Contact: <a href="mailto:${SUPPORT}">${SUPPORT}</a>.</p>

<h2>Data we collect</h2>
<h3>Account</h3>
<p>Your email address, a password (stored only as a secure hash by our authentication provider — we never see it) and the username you choose.</p>
<h3>Profile and preferences</h3>
<p>The categories and interests you pick, your sharing preference, Rou's look and the items you own, your coins, XP, level, streak and PRO status.</p>
<h3>Activity</h3>
<p>The challenges you get, whether you start, complete, skip, reroll or miss them, timestamps, and the optional reactions (like / dislike) and notes you add.</p>
<h3>Friends</h3>
<p>Your friend code and friend connections. Your friends can see your username, Rou's look, your streak and PRO badge, the coins you've earned and how your week is going. If you invite a friend to do your challenge together, they see that challenge. Your notes are never shown to anyone. If you block someone or report a person or a challenge, we store that and the reason you picked; the other person isn't told.</p>
<h3>Device</h3>
<p>A push notification token, so we can send your reminders and weekly recap, and your phone's time zone (for example Europe/Belgrade), so your day starts and ends at your midnight. Technical logs on our server include your IP address and are kept for a short time for security and debugging.</p>
<h3>Purchases</h3>
<p>If you buy PRO, Apple or Google process the payment — we never see your card details. RevenueCat receives the purchase record and a random account ID so we can unlock PRO.</p>
<h3>Ads</h3>
<p>Free users see ads from Google AdMob. Google may collect your device's advertising ID (only if you allow it), IP address, device information and how you interact with ads, to show and measure ads and prevent fraud. In the EEA and UK you are asked for consent first and can change it any time in <strong>Profile → Settings → Ad privacy choices</strong>. On iPhone, ads are only personalised if you allow tracking. PRO users see no ads, unless they choose to watch one for coins.</p>
<h3>Analytics and crash reports</h3>
<p>We use PostHog to understand how the app is used (for example which screens are opened and which features are used); these events are linked to your random account ID, not to your email address or username. We use Sentry to receive crash and error reports, linked to your account ID, with device and app version information. Both can also receive your IP address and phone model.</p>
<h3>Approximate location</h3>
<p>We never ask for your phone's location and don't use GPS. An IP address does show roughly where you are, such as your country or city, so Google AdMob, PostHog and RevenueCat may work out an approximate location from it, for ads, statistics and preventing fraud.</p>
<h3>When you email us or visit this website</h3>
<p>If you write to us, we keep your message and email address so we can help you. Our email is delivered by Spaceship and Gmail (Google). This website sets no cookies and has no analytics; it is hosted on GitHub Pages, and GitHub logs visitors' IP addresses for security.</p>

<h2>How AI is used</h2>
<p>Your daily challenge is written by an AI model from Anthropic (Claude). To personalise it we send your categories and interests, your streak, the day of the week and the texts of your recent, liked and disliked challenges. We do <strong>not</strong> send your name, email, username or notes. Anthropic does not use this data to train its models and deletes it within 30 days.</p>

<h2>Why we use your data (legal bases)</h2>
<ul>
<li><strong>To provide the app</strong> (account, challenges, streaks, friends, PRO) — performance of our contract with you.</li>
<li><strong>Personalised ads, tracking on iPhone and push notifications</strong> — your consent, which you can withdraw at any time.</li>
<li><strong>Analytics, crash reports, security and fraud prevention</strong> — our legitimate interest in keeping the app working and improving it.</li>
<li><strong>Purchase records</strong> — legal obligations (tax and accounting).</li>
</ul>
<p>We do not sell your personal data.</p>

<h2>Who processes your data</h2>
<table>
<tr><th>Service</th><th>What for</th><th>Where</th></tr>
<tr><td>Supabase</td><td>Account login and database</td><td>Germany (EU)</td></tr>
<tr><td>Resend</td><td>Sending account emails, such as password resets (your email address and the message)</td><td>USA</td></tr>
<tr><td>Railway</td><td>Hosting our server</td><td>Netherlands (EU)</td></tr>
<tr><td>Anthropic</td><td>Writing daily challenges (no personal identifiers)</td><td>USA</td></tr>
<tr><td>Google AdMob</td><td>Ads for free users</td><td>USA / global</td></tr>
<tr><td>RevenueCat</td><td>Managing PRO subscriptions</td><td>USA</td></tr>
<tr><td>Apple, Google</td><td>App stores, payments, push delivery</td><td>USA / global</td></tr>
<tr><td>Expo</td><td>Sending push notifications</td><td>USA</td></tr>
<tr><td>PostHog</td><td>Product analytics</td><td>USA</td></tr>
<tr><td>Sentry</td><td>Crash and error reports</td><td>Germany (EU)</td></tr>
<tr><td>GitHub, Spaceship, Gmail</td><td>This website and our support email</td><td>USA / global</td></tr>
</table>
<p>When data is processed outside the EEA or Serbia, the providers rely on safeguards such as the EU Standard Contractual Clauses or the EU–U.S. Data Privacy Framework.</p>

<h2>How long we keep it</h2>
<p>We keep your data while your account exists. When you delete your account it is removed from our database immediately. Copies in backups, server logs and email logs expire within 30 days, crash reports within 90 days, and usage statistics (linked only to a random account ID) within 12 months. A report you sent about a person or a challenge stays, but no longer says who sent it. Purchase records are kept by Apple, Google and RevenueCat as the law requires.</p>

<h2>Your rights</h2>
<p>You can ask for access to your data, a copy in a portable format, correction, deletion or restriction, and you can object to processing based on legitimate interests or withdraw consent at any time. Email <a href="mailto:${SUPPORT}">${SUPPORT}</a> — we reply within 30 days. You can delete your account yourself at any time (<a href="/delete-account/">how</a>). You also have the right to complain to a data protection authority — in Serbia the Commissioner for Information of Public Importance and Personal Data Protection, in the EU your local authority.</p>

<h2>Children</h2>
<p>Rouday is not meant for anyone under 16 and we do not knowingly collect data from them. If you believe a child has created an account, email us and we will delete it.</p>

<h2>Security</h2>
<p>All connections are encrypted (HTTPS), passwords are stored only as hashes, and database access rules make sure each user can only reach their own data.</p>

<h2>Changes</h2>
<p>If we change this policy in a meaningful way we will tell you in the app before the change takes effect, and update the date at the top.</p>
`,
  },
  {
    slug: 'terms',
    title: 'Rouday terms of use',
    description: 'The terms that apply when you use the Rouday app.',
    body: `
<h1>Terms of use</h1>
<p class="meta">Effective ${EFFECTIVE}</p>

<p>These terms apply when you use the Rouday app ("Rouday"), developed and operated by ${OWNER}, Serbia ("we"). By creating an account or using Rouday you agree to them. If you downloaded Rouday from the App Store, Apple's standard licence terms also apply.</p>

<h2>1. Who can use Rouday</h2>
<p>You must be at least 16 years old. You are responsible for your account, for keeping your password safe, and for everything done with it. Tell us at <a href="mailto:${SUPPORT}">${SUPPORT}</a> if you think someone else has access.</p>

<h2>2. Challenges are suggestions — use your judgment</h2>
<p>Daily challenges are written by AI and are only suggestions. They are not medical, fitness, psychological or any other professional advice. Before doing a challenge, make sure it is safe and suitable for you, your health, the weather and your surroundings, and skip or reroll anything that isn't. You take part at your own risk.</p>

<h2>3. Acceptable use</h2>
<p>Don't use Rouday for anything illegal; don't pick offensive usernames or impersonate others; don't harass other users; don't try to cheat streaks or coins, access other people's data, reverse-engineer the app or overload our servers. You can report a challenge or a person, and block a person, in the app. We may suspend or delete accounts that break these rules.</p>

<h2>4. Rouday PRO</h2>
<p>PRO is an auto-renewing subscription sold through Apple or Google. The price and any free trial are shown before you buy. If you start with a free trial, the paid subscription begins when the trial ends, unless you cancel before that. The subscription renews automatically unless you cancel at least 24 hours before the end of the current period; you manage and cancel it in your Apple or Google account settings. Refunds are handled by Apple or Google under their rules, without affecting your statutory rights.</p>

<h2>5. Coins and items</h2>
<p>Coins, Rou's items and other in-app rewards have no monetary value, can't be exchanged for money or transferred, and exist only inside Rouday. We may rebalance prices and rewards.</p>

<h2>6. Ads</h2>
<p>The free version shows ads. With PRO you see none, except the optional ads anyone can choose to watch for coins. Rewards are given only for ads watched to the end, and daily limits apply.</p>

<h2>7. Your content</h2>
<p>Your username, notes and reactions remain yours. You let us store and show them as needed to run Rouday (your username to your friends; notes only to you).</p>

<h2>8. Availability and changes</h2>
<p>We work hard to keep Rouday running, but it is provided "as is" and may sometimes be unavailable or contain errors. We may change, add or remove features.</p>

<h2>9. Liability</h2>
<p>To the extent the law allows, we are not liable for indirect or consequential damages, or for harm caused by doing a challenge that wasn't safe for you. Nothing in these terms limits liability that cannot be limited by law, or your rights as a consumer.</p>

<h2>10. Ending</h2>
<p>You can stop using Rouday and delete your account at any time (<a href="/delete-account/">how</a>). Deleting your account does not cancel a PRO subscription — cancel it in your Apple or Google account.</p>

<h2>11. Law</h2>
<p>These terms are governed by the laws of the Republic of Serbia. If you are a consumer living in another country, you keep the protection of that country's mandatory consumer laws.</p>

<h2>12. Changes to these terms</h2>
<p>If we change these terms in a meaningful way we will tell you in the app before the change takes effect. Questions: <a href="mailto:${SUPPORT}">${SUPPORT}</a>.</p>
`,
  },
]

for (const p of pages) {
  const dir = path.join(__dirname, p.slug)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), layout(p))
}
fs.writeFileSync(path.join(__dirname, '404.html'), layout({
  slug: '404', title: 'Page not found – Rouday', description: 'Page not found',
  body: '<h1>Page not found</h1><p><a href="/">Back to Rouday</a></p>',
}))
console.log('built', pages.length + 1, 'pages')
