export const SITE = {
  name: "Tvorba webu na míru",
  title: "Tvorba webu na míru od 5 990 Kč | Provoz 194 Kč ročně",
  description:
    "Levné webové stránky na míru pro živnostníky a firmy. Web s 1–5 stránkami od 5 990 Kč, hotový do 3 dnů. Provoz 194 Kč ročně.",
  email: "weblevne@geodrona.cz",
  phone: "+420 773 654 801",
  owner: "Ing. Ondřej Nový",
  ico: "momentálně na volné noze",
  domain: "https://weblevne.geodrona.cz",
  formEndpoint: "https://formspree.io/f/mnpvjprn", // Veřejná adresa https://formspree.io/f/VAŠE_ID, nikoliv soukromý API klíč.
  startingOffer: "Levné webové stránky od 5 990 Kč, hotové do 3 dnů.",
  startingDetails: "1–5 stránek · Kontaktní formulář · SSL · Základní SEO",
  hero: "Webové stránky na míru.",
  heroAccent: "Provoz za 194 Kč ročně.",
  intro:
    "Ušetřím vám peníze i čas a pomůžu vám být vidět. Jednoduše, srozumitelně a od zkušeného tvůrce, který se webům věnuje od roku 2013.",
  operation:
    "Provoz vašeho webu vás vyjde na pouhých 194 Kč ročně. Web běží na rychlé a spolehlivé infrastruktuře bez měsíčních poplatků, platíte jen za doménu.",
  extras:
    "Využijete-li dodatečné služby, například vlastní server, firemní e-maily nebo správu, cena se odpovídajícím způsobem zvyšuje. Vždy předem a bez překvapení.",
  capacity:
    "Všechny projekty realizuji podle časové náročnosti. Webům se věnuji s vášní a vedle hlavní práce. Díky tomu držím ceny nízko.",
  pricesNote: "Ceny jsou orientační, přesnou nabídku dostanete po krátké nezávazné konzultaci.",
  about:
    "Webům se věnuji od roku 2013. Z koníčku se postupně stala práce, která mě stále baví. Věřím, že dobrý web nemusí být složitý ani drahý.",
  aboutMore:
    "Ctím férové ceny, jasnou komunikaci a weby, které se dobře ovládají i pro méně technicky zdatné. Vše vám vysvětlím lidsky a bez zbytečných odborných výrazů.",
  response: "Ozvu se vám zpravidla do 24 hodin.",
  completedCount: "9+",
  activeCount: "5+",
};
export const NAV = [
  { id: "sluzby", label: "Služby" },
  { id: "cenik", label: "Ceník" },
  { id: "projekty", label: "Projekty" },
  { id: "o-mne", label: "O mně" },
  { id: "kontakt", label: "Kontakt" },
];
export const PACKAGES = [
  {
    name: "Web pro váš začátek",
    eyebrow: "QUICK BUDGET BALÍČEK",
    price: "od 5 990 Kč",
    min: 5990,
    max: 5990,
    description:
      "Responzivní web s 1–5 stránkami, hotový do 3 dnů. Pro portfolio služeb, osobní prezentaci nebo životopis.",
    features: [
      "1–5 stránek s moderním designem",
      "Responzivita na mobilech",
      "Kontaktní formulář",
      "Základní SEO pro vyhledávače",
      "Napojení na doménu a SSL certifikát",
    ],
    badge: "Nejoblíbenější",
    featured: true,
    cta: "Chci jednoduchý web",
    type: "Vizitka",
  },
  {
    name: "Menší firemní web",
    eyebrow: "PRO VAŠE PODNIKÁNÍ",
    price: "22 000 – 30 000 Kč",
    min: 22000,
    max: 30000,
    description:
      "Více prostoru pro vaše služby, reference a příběh firmy. Přehledný web o 3–6 stranách.",
    features: [
      "Podstránky: služby, reference, o nás",
      "Rychlé načítání na všech zařízeních",
      "Napojení na analytiku GA4",
      "Cookies lišta dle využitých služeb",
      "Firemní e-maily",
    ],
    badge: "Dle aktuálního časového vytížení",
    featured: false,
    cta: "Chci firemní web",
    type: "Firemní web",
  },
  {
    name: "Gastro weby a e-shopy",
    eyebrow: "SPECIALIZOVANÉ ŘEŠENÍ",
    price: "Individuálně",
    min: null,
    max: null,
    description:
      "Web pro restauraci, kavárnu nebo malý e-shop na míru. Společně najdeme vhodné řešení.",
    features: [
      "Řešení podle vašich potřeb",
      "Přehledná nabídka či jídelní lístek",
      "Propojení s potřebnými službami",
      "Osobní konzultace a doporučení",
    ],
    badge: "Dle rozsahu projektu",
    featured: false,
    cta: "Proberme váš projekt",
    type: "Gastro web",
  },
];
export const STEPS = [
  {
    title: "Nezávazná poptávka",
    text: "Napište mi, co potřebujete. Stačí pár vět o vašem podnikání.",
  },
  {
    title: "Konzultace a nabídka",
    text: "Krátce si zavoláme a domluvíme rozsah, termín i férovou cenu.",
  },
  {
    title: "Návrh a realizace",
    text: "Připravím návrh a společně jej doladíme. Pak se pustím do tvorby.",
  },
  { title: "Spuštění a předání", text: "Web spustím na vaší doméně a vysvětlím vám vše potřebné." },
];
export const PROJECTS = [
  {
    name: "Ateliér Novák",
    category: "Řemeslo & služby",
    description: "Přehledná prezentace truhlářské dílny a její práce.",
    theme: "studio",
    url: "",
    headline: "Poctivé řemeslo.\nNábytek s příběhem.",
  },
  {
    name: "Kavárna Zrnko",
    category: "Gastro",
    description: "Útulná online vizitka kavárny s nabídkou a otevírací dobou.",
    theme: "cafe",
    url: "",
    headline: "Dobrá káva.\nJeště lepší chvíle.",
  },
  {
    name: "Klidná zahrada",
    category: "Malé firmy",
    description: "Jednoduchý firemní web pro návrhy a péči o zahrady.",
    theme: "garden",
    url: "",
    headline: "Místo, kde\nse dobře dýchá.",
  },
  {
    name: "Studio Pohyb",
    category: "Služby",
    description: "Srozumitelná nabídka lekcí a kontakt na lektorku.",
    theme: "movement",
    url: "",
    headline: "Najděte svůj\nvlastní rytmus.",
  },
  {
    name: "Malý obchod",
    category: "E-shop",
    description: "Ukázka přehledné nabídky lokálních výrobků.",
    theme: "shop",
    url: "",
    headline: "Malé věci.\nVelká radost.",
  },
];
export const FAQ = [
  {
    q: "Kolik stojí provoz webu?",
    a: "U základního webu je provoz 194 Kč ročně – platíte pouze doménu. Vlastní server, firemní e-maily nebo pravidelná správa se účtují navíc. Konečnou cenu vždy znáte předem.",
  },
  {
    q: "Co když nemám vlastní doménu?",
    a: "S výběrem i registrací domény vám pomohu. Společně zvolíme snadno zapamatovatelnou adresu a web na ni připojíme.",
  },
  {
    q: "Kdo mi bude web spravovat?",
    a: "Po spuštění vám web předám a vysvětlím vše potřebné. Pokud se o něj nechcete starat, můžeme se domluvit na další správě. Její rozsah a cenu si odsouhlasíme předem.",
  },
  {
    q: "Jak dlouho tvorba webu trvá?",
    a: "Základní responzivní web s 1–5 stránkami je hotový do 3 dnů. Je vhodný například pro portfolio služeb, osobní prezentaci či životopis. U většího firemního webu nebo e-shopu termín domluvíme podle rozsahu a aktuální kapacity.",
  },
  {
    q: "Dostanu i firemní e-mail?",
    a: "Ano, firemní e-maily jsou součástí nabídky menšího firemního webu. K jednoduché vizitce je mohu zařídit jako doplňkovou službu. Konkrétní cenu provozu domluvíme předem.",
  },
  {
    q: "Bude web dobře vidět i na mobilu?",
    a: "Ano. Každý web přizpůsobím mobilům, tabletům i počítačům. Text zůstane čitelný, tlačítka dostatečně velká a kontakt snadno dostupný.",
  },
];
export const WEB_TYPES = ["Vizitka", "Firemní web", "Gastro web", "E-shop", "Nevím"] as const;
export const PRIVACY =
  "Údaje z formuláře (jméno, e-mail, případně telefon a zpráva) slouží pouze k vyřízení vaší poptávky a navazující komunikaci. Po zapojení formuláře bude jeho provozovatelem Formspree, které údaje zpracuje pro doručení zprávy. Nepoužívám údaje pro reklamu ani sledování. Před spuštěním zde doplním svou identitu, kontakt a konkrétní dobu uchování. O přístup k údajům, opravu nebo výmaz můžete požádat e-mailem. Tento web nepoužívá cookies ani analytiku.";
