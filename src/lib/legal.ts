import type { Site } from "@/lib/site";

export type LegalKind = "terms" | "privacy" | "shipping";

export type Part =
  | { p: string; link?: { href: string; label: string } }
  | { list: string[] }
  | { rows: [string, string][] }
  | { form: string[] };

export type LegalDoc = {
  title: string;
  updated: string;
  intro: string;
  sections: { h: string; parts: Part[] }[];
};

const UPDATED = { lv: "Spēkā no 2026. gada 9. decembra", en: "Effective from 9 December 2026" };

export const legalTitles: Record<LegalKind, { lv: string; en: string }> = {
  terms: { lv: "Lietošanas noteikumi", en: "Terms of use" },
  privacy: { lv: "Privātuma un sīkdatņu politika", en: "Privacy and cookie policy" },
  shipping: { lv: "Piegāde un atgriešana", en: "Shipping and returns" },
};

function or(value: string, missing: string): string {
  return value.trim() || `[${missing}]`;
}

function details(site: Site, lang: "lv" | "en") {
  const c = site.company;
  const lv = lang === "lv";
  return {
    seller: or(c.legalName, lv ? "pārdevēja vārds, uzvārds vai nosaukums" : "seller's name or company name"),
    regNo: or(c.regNo, lv ? "reģistrācijas numurs" : "registration number"),
    address: or(c.address, lv ? "juridiskā adrese" : "registered address"),
    email: or(site.artist.email, lv ? "e-pasts" : "email"),
    phone: site.artist.phone.trim(),
    vatNo: c.vatNo.trim(),
    bank: or(c.bank, lv ? "banka" : "bank"),
    iban: or(c.iban, "IBAN"),
    swift: or(c.swift, "SWIFT"),
    artist: site.artist.name.trim() || site.company.legalName.trim() || (lv ? "māksliniece" : "the artist"),
    area: or(lv ? c.shipArea : c.shipAreaEn || c.shipArea, lv ? "valstis un piegādes veidi" : "countries and delivery methods"),
    cost: or(lv ? c.shipCost : c.shipCostEn || c.shipCost, lv ? "piegādes cena" : "shipping cost"),
    time: or(lv ? c.shipTime : c.shipTimeEn || c.shipTime, lv ? "piegādes laiks" : "delivery time"),
    pickup: (lv ? c.pickup : c.pickupEn || c.pickup).trim(),
  };
}

function sellerRows(d: ReturnType<typeof details>, lang: "lv" | "en", bank: boolean): [string, string][] {
  const lv = lang === "lv";
  const rows: [string, string][] = [
    [lv ? "Pārdevējs" : "Seller", d.seller],
    [lv ? "Reģistrācijas Nr." : "Registration no.", d.regNo],
  ];
  if (d.vatNo) rows.push([lv ? "PVN Nr." : "VAT no.", d.vatNo]);
  rows.push([lv ? "Adrese" : "Address", d.address], [lv ? "E-pasts" : "Email", d.email]);
  if (d.phone) rows.push([lv ? "Tālrunis" : "Phone", d.phone]);
  if (bank) rows.push([lv ? "Banka" : "Bank", d.bank], ["IBAN", d.iban], ["SWIFT / BIC", d.swift]);
  return rows;
}

export function legalDoc(kind: LegalKind, lang: "lv" | "en", site: Site, base: "" | "/v2"): LegalDoc {
  const d = details(site, lang);
  const title = legalTitles[kind][lang];
  const updated = UPDATED[lang];
  const shippingLink = { href: `${base}/piegade`, label: legalTitles.shipping[lang] };
  const privacyLink = { href: `${base}/privatums`, label: legalTitles.privacy[lang] };

  if (lang === "lv") {
    if (kind === "terms") {
      return {
        title,
        updated,
        intro: "Šie noteikumi attiecas uz šo vietni un darbu iegādi tajā. Pērkot darbu, jūs piekrītat šiem noteikumiem.",
        sections: [
          { h: "Pārdevējs", parts: [{ rows: sellerRows(d, lang, true) }] },
          {
            h: "Darbi un cenas",
            parts: [
              { p: "Katrs darbs ir oriģināls vienā eksemplārā, ja pie darba nav norādīts citādi. Fotogrāfijās krāsas var nedaudz atšķirties no īstajām — tas atkarīgs no ekrāna iestatījumiem un apgaismojuma." },
              { p: `Cenas norādītas eiro (EUR). ${d.vatNo ? "Cenās ir iekļauts PVN." : "Pārdevējs nav reģistrēts kā PVN maksātājs, tāpēc cenām PVN nepiemēro."}` },
              { p: "Piegāde darba cenā nav iekļauta. Piegādes cenu redzat pirms apmaksas, un sīkāk tā aprakstīta lapā", link: shippingLink },
              { p: "Darbu, kas atzīmēts kā pārdots, iegādāties vairs nevar." },
            ],
          },
          {
            h: "Pasūtīšana un līguma noslēgšana",
            parts: [
              { list: ["Ielieciet darbu grozā.", "Grozā pārbaudiet pasūtījumu un turpiniet uz apmaksu.", "Norādiet vārdu, uzvārdu, e-pastu, tālruni un piegādes adresi.", "Samaksājiet ar maksājumu karti vai internetbanku."] },
              { p: "Līgums ir noslēgts brīdī, kad maksājums ir veiksmīgi apstiprināts. Apstiprinājumu ar pasūtījuma informāciju nosūtām uz jūsu e-pastu." },
              { p: "Ja vienu un to pašu darbu vienlaikus nopērk divi pircēji, vēlāk veikto maksājumu atmaksājam pilnā apmērā un par to nekavējoties paziņojam." },
            ],
          },
          {
            h: "Apmaksa",
            parts: [
              { p: "Maksājumus ar karti un internetbanku apstrādā EveryPay AS — licencēta maksājumu iestāde. Kartes datus ievadāt EveryPay drošajā maksājumu lapā; mēs tos neredzam un neglabājam." },
              { p: "Pēc vienošanās var maksāt arī ar bankas pārskaitījumu uz augstāk norādīto kontu. Šādā gadījumā darbu nosūtām, kad maksājums ir saņemts." },
            ],
          },
          {
            h: "Pasūtījuma darbi",
            parts: [
              { p: "Gleznu pēc jūsu idejas, izmēra vai fotogrāfijas saskaņojam individuāli. Cenu, izmēru, tehniku, termiņu un iespējamo avansu atrunājam rakstiski pirms darba sākuma." },
              { p: "Pasūtījuma darbs tiek izgatavots pēc jūsu norādēm, tāpēc uz to neattiecas 14 dienu atteikuma tiesības (Ministru kabineta 2014. gada 20. maija noteikumi Nr. 255 „Noteikumi par distances līgumu”)." },
              { p: "Ja pērkat uzņēmuma vārdā, patērētāju tiesību normas, tostarp atteikuma tiesības, neattiecas. Sadarbības noteikumus šādā gadījumā atrunājam atsevišķi." },
            ],
          },
          { h: "Piegāde un atteikuma tiesības", parts: [{ p: "Piegādes nosacījumi, 14 dienu atteikuma tiesības un atteikuma veidlapa ir lapā", link: shippingLink }] },
          {
            h: "Atbilstība līgumam un pretenzijas",
            parts: [
              { p: "Ja darbs neatbilst aprakstam vai ir bojāts, patērētājam ir tiesības iesniegt pretenziju divu gadu laikā no darba saņemšanas dienas saskaņā ar Patērētāju tiesību aizsardzības likumu." },
              { p: `Pretenziju sūtiet uz ${d.email}, aprakstot problēmu un pievienojot fotogrāfijas. Uz rakstisku pretenziju atbildam 15 dienu laikā. Tā kā darbi ir unikāli, parasti piedāvājam darbu salabot vai atmaksāt naudu.` },
            ],
          },
          {
            h: "Autortiesības",
            parts: [
              { p: `Visu darbu un vietnes attēlu autore ir ${d.artist}, un autortiesības pieder viņai. Pērkot gleznu, jūs iegūstat īpašumā pašu darbu, bet ne tiesības to reproducēt — piemēram, drukāt kopijas vai izmantot komerciāliem nolūkiem.` },
              { p: "Vietnes attēlus un tekstus bez rakstiskas atļaujas nedrīkst kopēt vai izmantot citur." },
            ],
          },
          {
            h: "Strīdu risināšana",
            parts: [
              { p: `Domstarpības vispirms cenšamies atrisināt sarunu ceļā — rakstiet uz ${d.email}.` },
              { p: "Ja vienoties neizdodas, patērētājs var vērsties Patērētāju tiesību aizsardzības centrā (www.ptac.gov.lv), tostarp Patērētāju strīdu risināšanas komisijā, vai tiesā. Līgumam piemērojami Latvijas Republikas tiesību akti." },
            ],
          },
          { h: "Izmaiņas", parts: [{ p: "Noteikumus varam atjaunināt. Pasūtījumam piemēro tos noteikumus, kas bija spēkā tā veikšanas brīdī. Par personas datu apstrādi lasiet lapā", link: privacyLink }] },
        ],
      };
    }
    if (kind === "privacy") {
      return {
        title,
        updated,
        intro: "Šajā lapā aprakstīts, kādus personas datus apstrādājam, kāpēc un cik ilgi. Datus apstrādājam saskaņā ar Vispārīgo datu aizsardzības regulu (VDAR) un Latvijas tiesību aktiem.",
        sections: [
          { h: "Pārzinis", parts: [{ rows: sellerRows(d, lang, false) }] },
          {
            h: "Kādus datus apstrādājam un kāpēc",
            parts: [
              {
                list: [
                  "Pasūtījumi — vārds, uzvārds, e-pasts, tālrunis, piegādes adrese, nopirktie darbi, summa un maksājuma statuss. Tie vajadzīgi līguma izpildei (VDAR 6. panta 1. punkta „b” apakšpunkts) un grāmatvedības prasību izpildei (turpat, „c” apakšpunkts).",
                  "Saziņa — vārds, e-pasts un ziņa, ko sūtāt caur kontaktu formu vai e-pastu. Tos izmantojam, lai atbildētu un sagatavotu piedāvājumu (turpat, „b” un „f” apakšpunkts).",
                  "Tehniskie dati — IP adrese, pārlūka veids un apmeklējuma laiks, ko mitināšanas pakalpojums īslaicīgi saglabā servera žurnālos vietnes drošībai un darbībai (turpat, „f” apakšpunkts — leģitīmās intereses).",
                ],
              },
              { p: "Maksājumu kartes datus mēs neredzam — tos apstrādā maksājumu pakalpojuma sniedzējs EveryPay AS." },
            ],
          },
          {
            h: "Cik ilgi glabājam",
            parts: [
              {
                list: [
                  "Pasūtījumu un grāmatvedības dokumentus — 5 gadus, kā to prasa Grāmatvedības likums.",
                  "Saraksti — kamēr tā vajadzīga jūsu jautājuma vai pasūtījuma risināšanai un iespējamo pretenziju termiņā.",
                  "Servera žurnālus — īsu laiku, ko nosaka mitināšanas pakalpojums.",
                ],
              },
            ],
          },
          {
            h: "Kam datus nododam",
            parts: [
              { p: "Datus nepārdodam. Tos saņem tikai pakalpojumu sniedzēji, bez kuriem vietne vai pasūtījums nevar darboties:" },
              { list: ["vietnes mitināšanas pakalpojuma sniedzējs;", "EveryPay AS — maksājumu apstrāde;", "pārvadātājs — vārds, tālrunis un piegādes adrese;", "e-pasta pakalpojuma sniedzējs;", "grāmatvedis;", "valsts iestādes, ja to prasa likums."] },
              { p: "Ja kāds pakalpojumu sniedzējs datus apstrādā ārpus Eiropas Ekonomikas zonas, tas notiek ar VDAR paredzētām garantijām, piemēram, Eiropas Komisijas standartlīguma klauzulām." },
            ],
          },
          {
            h: "Jūsu tiesības",
            parts: [
              { p: `Jums ir tiesības piekļūt saviem datiem, labot tos, prasīt to dzēšanu vai apstrādes ierobežošanu, iebilst pret apstrādi un saņemt datus pārnesamā formātā. Rakstiet uz ${d.email} — atbildēsim viena mēneša laikā.` },
              { p: "Ja uzskatāt, ka jūsu dati apstrādāti nepareizi, varat iesniegt sūdzību Datu valsts inspekcijā (www.dvi.gov.lv)." },
            ],
          },
          {
            h: "Sīkdatnes un pārlūka atmiņa",
            parts: [
              { p: "Vietne neizmanto analītikas, reklāmas vai izsekošanas sīkdatnes, tāpēc piekrišanas logu nerādām. Izmantojam tikai to, kas vajadzīgs vietnes darbībai:" },
              { rows: [["es-lang", "Sīkdatne, kas atceras izvēlēto valodu. Glabājas 1 gadu."], ["es-basket", "Groza saturs jūsu pārlūka atmiņā (localStorage), lai izvēlētie darbi nepazustu, pārlādējot lapu."], ["es-theme", "Izvēlētā krāsu tēma jūsu pārlūka atmiņā (localStorage)."]] },
              { p: "Tos jebkurā brīdī varat izdzēst pārlūka iestatījumos. EveryPay maksājumu lapa un saites uz Instagram vai Facebook ved uz citiem pakalpojumiem, kuriem ir savas privātuma politikas." },
            ],
          },
          { h: "Izmaiņas", parts: [{ p: "Politiku varam atjaunināt. Spēkā esošā versija vienmēr ir šajā lapā." }] },
        ],
      };
    }
    return {
      title,
      updated,
      intro: "Katru darbu iesaiņojam rūpīgi, lai tas ceļā netiktu bojāts. Šeit uzzināsiet, kur, cik ātri un par kādu cenu piegādājam un kā darbu atdot atpakaļ.",
      sections: [
        { h: "Kur piegādājam", parts: [{ p: d.area }, ...(d.pickup ? [{ p: `Saņemšana klātienē: ${d.pickup}` }] : [])] },
        { h: "Piegādes cena", parts: [{ p: d.cost }, { p: "Piegādes cenu redzat pirms apmaksas." }] },
        {
          h: "Piegādes laiks",
          parts: [
            { p: d.time },
            { p: "Kad sūtījums ir ceļā, nosūtām izsekošanas informāciju, ja pārvadātājs to nodrošina. Sūtījumiem uz valstīm ārpus Eiropas Savienības var tikt piemēroti muitas nodokļi un maksas, ko sedz saņēmējs." },
          ],
        },
        {
          h: "Ja sūtījums ir bojāts",
          parts: [{ p: `Lūdzu, atveriet sūtījumu drīz pēc saņemšanas. Ja iepakojums vai darbs ir bojāts, nofotografējiet abus un pēc iespējas ātrāk rakstiet uz ${d.email}. Par bojājumiem pārvadāšanas laikā atbildam mēs — darbu salabosim vai atmaksāsim pilnu summu, arī piegādi.` }],
        },
        {
          h: "Atteikuma tiesības — 14 dienas",
          parts: [
            {
              list: [
                "Patērētājs var atteikties no pirkuma 14 dienu laikā no dienas, kad saņēmis darbu, nenorādot iemeslu.",
                `Lai atteiktos, nosūtiet skaidru paziņojumu uz ${d.email} vai aizpildiet zemāk esošo veidlapu. Pietiek, ja paziņojumu nosūtāt pirms termiņa beigām.`,
                "Darbu nosūtiet vai nogādājiet atpakaļ 14 dienu laikā pēc paziņojuma nosūtīšanas uz adresi, ko norādīsim atbildē. Atpakaļsūtīšanas izmaksas sedz pircējs.",
                "Darbu sūtiet labi iesaiņotu. Ja tā vērtība samazinājusies tādas apiešanās dēļ, kas nav vajadzīga darba apskatei, atmaksājamo summu varam samazināt.",
                "Atmaksājam visu samaksāto summu, ieskaitot sākotnējo piegādi (lētākā piedāvātā piegādes veida apmērā), 14 dienu laikā no paziņojuma saņemšanas. Atmaksu varam aizturēt, līdz saņemam darbu vai apliecinājumu, ka tas nosūtīts. Naudu atmaksājam ar to pašu maksāšanas līdzekli, ko izmantojāt pirkumam.",
              ],
            },
            { p: "Atteikuma tiesības neattiecas uz pasūtījuma darbiem, kas gleznoti pēc jūsu norādēm." },
          ],
        },
        {
          h: "Atteikuma veidlapa",
          parts: [
            { p: "Aizpildiet un nosūtiet šo veidlapu tikai tad, ja vēlaties atteikties no līguma." },
            {
              form: [
                `Kam: ${d.seller}, ${d.address}, ${d.email}`,
                "Es paziņoju, ka atsakos no līguma par šāda darba pirkumu: ______________________",
                "Pasūtīšanas datums / saņemšanas datums: ______________________",
                "Pircēja vārds, uzvārds: ______________________",
                "Pircēja adrese: ______________________",
                "Paraksts (ja veidlapu iesniedz papīra formā): ______________________",
                "Datums: ______________________",
              ],
            },
          ],
        },
      ],
    };
  }

  if (kind === "terms") {
    return {
      title,
      updated,
      intro: "These terms apply to this website and to buying works through it. By buying a work you confirm that you have read and accept them.",
      sections: [
        { h: "Seller", parts: [{ rows: sellerRows(d, lang, true) }] },
        {
          h: "Works and prices",
          parts: [
            { p: "Each work is a one-of-a-kind original unless stated otherwise on its page. Colours in photographs may differ slightly from the real work depending on screen settings and lighting." },
            { p: `Prices are in euro (EUR). ${d.vatNo ? "Prices include VAT." : "The seller is not registered for VAT, so no VAT is charged."}` },
            { p: "Shipping is not included in the price of a work. You see the shipping cost before paying, and it is described on the page", link: shippingLink },
            { p: "Works marked as sold can no longer be bought." },
          ],
        },
        {
          h: "Ordering and the contract",
          parts: [
            { list: ["Add a work to the basket.", "Check the order in the basket and continue to payment.", "Enter your name, email, phone number and delivery address.", "Pay by card or online banking."] },
            { p: "The contract is concluded when the payment is successfully confirmed. We email you a confirmation with the order details." },
            { p: "If two buyers pay for the same work at the same time, we refund the later payment in full and let that buyer know straight away." },
          ],
        },
        {
          h: "Payment",
          parts: [
            { p: "Card and online banking payments are processed by EveryPay AS, a licensed payment institution. You enter your card details on EveryPay's secure payment page; we never see or store them." },
            { p: "By agreement you can also pay by bank transfer to the account above. In that case we ship the work once the payment has arrived." },
          ],
        },
        {
          h: "Commissions",
          parts: [
            { p: "A painting based on your idea, size or photograph is agreed individually. Price, size, technique, timing and any deposit are agreed in writing before work begins." },
            { p: "A commission is made to your specifications, so the 14-day right of withdrawal does not apply to it (Cabinet Regulation No. 255 of 20 May 2014 on distance contracts)." },
            { p: "If you buy on behalf of a company, consumer protection rules, including the right of withdrawal, do not apply. Terms for such orders are agreed separately." },
          ],
        },
        { h: "Shipping and right of withdrawal", parts: [{ p: "Shipping terms, the 14-day right of withdrawal and the withdrawal form are on the page", link: shippingLink }] },
        {
          h: "Conformity and complaints",
          parts: [
            { p: "If a work does not match its description or is damaged, consumers may make a claim within two years of receiving it under the Latvian Consumer Rights Protection Law." },
            { p: `Send your claim to ${d.email} with a description and photographs. We reply to written claims within 15 days. As every work is unique, we usually offer a repair or a refund.` },
          ],
        },
        {
          h: "Copyright",
          parts: [
            { p: `Copyright in all works and images on this website belongs to ${d.artist}. Buying a painting gives you ownership of the physical work, not the right to reproduce it — for example, to print copies or use it commercially.` },
            { p: "Images and text from this website may not be copied or used elsewhere without written permission." },
          ],
        },
        {
          h: "Disputes",
          parts: [
            { p: `We first try to resolve any disagreement directly — write to ${d.email}.` },
            { p: "If we cannot agree, consumers may contact the Consumer Rights Protection Centre of Latvia (www.ptac.gov.lv), including its Consumer Dispute Resolution Committee, or go to court. The contract is governed by the laws of the Republic of Latvia." },
          ],
        },
        { h: "Changes", parts: [{ p: "We may update these terms. An order is governed by the terms in force when it was placed. For how we handle personal data, see the page", link: privacyLink }] },
      ],
    };
  }
  if (kind === "privacy") {
    return {
      title,
      updated,
      intro: "This page explains what personal data we process, why, and for how long. We process data in line with the General Data Protection Regulation (GDPR) and Latvian law.",
      sections: [
        { h: "Controller", parts: [{ rows: sellerRows(d, lang, false) }] },
        {
          h: "What we process and why",
          parts: [
            {
              list: [
                "Orders — name, email, phone number, delivery address, works bought, amount and payment status. Needed to perform the contract (GDPR Article 6(1)(b)) and to meet accounting obligations (Article 6(1)(c)).",
                "Messages — name, email and the message you send through the contact form or by email. Used to reply and to prepare an offer (Article 6(1)(b) and (f)).",
                "Technical data — IP address, browser type and time of visit, kept briefly in server logs by the hosting provider for security and operation of the site (Article 6(1)(f), legitimate interests).",
              ],
            },
            { p: "We never see card details — they are processed by the payment provider EveryPay AS." },
          ],
        },
        {
          h: "How long we keep it",
          parts: [
            {
              list: [
                "Order and accounting records — 5 years, as required by the Latvian Accounting Law.",
                "Correspondence — as long as needed to deal with your question or order and any related claim.",
                "Server logs — for the short period set by the hosting provider.",
              ],
            },
          ],
        },
        {
          h: "Who receives it",
          parts: [
            { p: "We do not sell data. It is shared only with providers the site or your order cannot work without:" },
            { list: ["our website hosting provider;", "EveryPay AS — payment processing;", "the courier — name, phone number and delivery address;", "our email provider;", "our accountant;", "public authorities where the law requires it."] },
            { p: "Where a provider processes data outside the European Economic Area, this is done with GDPR safeguards such as the European Commission's standard contractual clauses." },
          ],
        },
        {
          h: "Your rights",
          parts: [
            { p: `You have the right to access your data, correct it, ask for it to be erased or its processing restricted, object to processing, and receive it in a portable format. Write to ${d.email} — we reply within one month.` },
            { p: "If you believe your data has been mishandled, you can complain to the Latvian Data State Inspectorate (www.dvi.gov.lv)." },
          ],
        },
        {
          h: "Cookies and browser storage",
          parts: [
            { p: "This website uses no analytics, advertising or tracking cookies, so we do not show a consent banner. We only store what the site needs to work:" },
            { rows: [["es-lang", "A cookie that remembers your language. Kept for 1 year."], ["es-basket", "Your basket, kept in your browser's storage (localStorage) so chosen works survive a page reload."], ["es-theme", "Your chosen colour theme, kept in your browser's storage (localStorage)."]] },
            { p: "You can clear these in your browser settings at any time. The EveryPay payment page and links to Instagram or Facebook lead to other services with their own privacy policies." },
          ],
        },
        { h: "Changes", parts: [{ p: "We may update this policy. The current version is always on this page." }] },
      ],
    };
  }
  return {
    title,
    updated,
    intro: "Every work is packed with care so it arrives safely. Here is where we ship, how fast and at what cost, and how to send a work back.",
    sections: [
      { h: "Where we ship", parts: [{ p: d.area }, ...(d.pickup ? [{ p: `Pickup in person: ${d.pickup}` }] : [])] },
      { h: "Shipping cost", parts: [{ p: d.cost }, { p: "You see the shipping cost before paying." }] },
      {
        h: "Delivery time",
        parts: [
          { p: d.time },
          { p: "Once your parcel is on its way we send tracking details where the courier provides them. Parcels sent outside the European Union may be subject to customs duties and fees, paid by the recipient." },
        ],
      },
      {
        h: "If the parcel arrives damaged",
        parts: [{ p: `Please open the parcel soon after it arrives. If the packaging or the work is damaged, photograph both and write to ${d.email} as soon as possible. Damage in transit is our responsibility — we will repair the work or refund the full amount, including shipping.` }],
      },
      {
        h: "Right of withdrawal — 14 days",
        parts: [
          {
            list: [
              "Consumers may withdraw from the purchase within 14 days of receiving the work, without giving a reason.",
              `To withdraw, send a clear statement to ${d.email} or fill in the form below. It is enough to send it before the deadline.`,
              "Send or bring the work back within 14 days of notifying us, to the address we give in our reply. The buyer pays for return shipping.",
              "Pack the work well. If its value is reduced by handling beyond what is needed to inspect it, we may reduce the refund accordingly.",
              "We refund the full amount paid, including the original shipping (up to the cheapest standard option offered), within 14 days of receiving your notice. We may hold the refund until we receive the work or proof that it has been sent. Refunds go back to the payment method you used.",
            ],
          },
          { p: "The right of withdrawal does not apply to commissions painted to your specifications." },
        ],
      },
      {
        h: "Withdrawal form",
        parts: [
          { p: "Fill in and send this form only if you wish to withdraw from the contract." },
          {
            form: [
              `To: ${d.seller}, ${d.address}, ${d.email}`,
              "I hereby give notice that I withdraw from the contract for the purchase of the following work: ______________________",
              "Ordered on / received on: ______________________",
              "Name of buyer: ______________________",
              "Address of buyer: ______________________",
              "Signature (only if this form is sent on paper): ______________________",
              "Date: ______________________",
            ],
          },
        ],
      },
    ],
  };
}
