// Odeslání potvrzení o daru e-mailem – jen pro server. SMTP_URL (smtps://…@smtp.seznam.cz:465) ani heslo se
// nikam nevypisují; skrytá kopie jde do schránky info@tyrovsti.cz, která slouží jako archiv potvrzení.
import nodemailer from 'nodemailer'
import { Language } from '../../types'
import { cisloPotvrzeni } from './potvrzeni'

export const ARCHIV = 'info@tyrovsti.cz'

export const nastaveniPosty = () => {
  const smtp = process.env.SMTP_URL
  const od = process.env.MAIL_FROM
  return smtp && od ? { smtp, od } : null
}

const TEXTY: Record<
  Language,
  { predmet: (cislo: string) => string; text: (cislo: string) => string }
> = {
  cs: {
    predmet: (c) => `Potvrzení o daru ${c} – Týřovští z.s.`,
    text: (c) =>
      `Dobrý den,\n\nděkujeme za váš dar. Pomáhá nám psát a překládat články na tyrovsti.cz.\n\n` +
      `V příloze posíláme potvrzení o přijetí daru č. ${c}, které můžete použít v daňovém přiznání.\n\n` +
      `S pozdravem\nTýřovští z.s.\nhttps://tyrovsti.cz`,
  },
  en: {
    predmet: (c) => `Donation receipt ${c} – Týřovští z.s.`,
    text: (c) =>
      `Hello,\n\nthank you for your donation. It helps us write and translate the articles on tyrovsti.cz.\n\n` +
      `Attached is the donation receipt no. ${c} (in Czech), which can be used for a Czech tax return.\n\n` +
      `Best regards\nTýřovští z.s.\nhttps://tyrovsti.cz/en`,
  },
  de: {
    predmet: (c) => `Spendenbestätigung ${c} – Týřovští z.s.`,
    text: (c) =>
      `Guten Tag,\n\nvielen Dank für Ihre Spende. Sie hilft uns, die Artikel auf tyrovsti.cz zu schreiben und zu übersetzen.\n\n` +
      `Im Anhang finden Sie die Spendenbestätigung Nr. ${c} (auf Tschechisch), die Sie für eine tschechische Steuererklärung verwenden können.\n\n` +
      `Mit freundlichen Grüßen\nTýřovští z.s.\nhttps://tyrovsti.cz/de`,
  },
  it: {
    predmet: (c) => `Ricevuta della donazione ${c} – Týřovští z.s.`,
    text: (c) =>
      `Buongiorno,\n\ngrazie per la vostra donazione. Ci aiuta a scrivere e tradurre gli articoli su tyrovsti.cz.\n\n` +
      `In allegato trovate la ricevuta della donazione n. ${c} (in ceco), utilizzabile per una dichiarazione dei redditi in Repubblica Ceca.\n\n` +
      `Cordiali saluti\nTýřovští z.s.\nhttps://tyrovsti.cz/it`,
  },
}

export const posliPotvrzeni = async ({
  komu,
  jazyk,
  vs,
  pdf,
}: {
  komu: string
  jazyk?: string
  vs: string
  pdf: Uint8Array
}) => {
  const nastaveni = nastaveniPosty()
  if (!nastaveni) throw new Error('Pošta není nastavená')
  const texty = TEXTY[(jazyk as Language) in TEXTY ? (jazyk as Language) : 'cs']
  const cislo = cisloPotvrzeni(vs)
  const transport = nodemailer.createTransport({
    url: nastaveni.smtp,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })
  try {
    await transport.sendMail({
      from: nastaveni.od,
      to: komu,
      bcc: ARCHIV,
      subject: texty.predmet(cislo),
      text: texty.text(cislo),
      attachments: [
        {
          filename: `potvrzeni-o-daru-${cislo}.pdf`,
          content: Buffer.from(pdf),
          contentType: 'application/pdf',
        },
      ],
    })
  } finally {
    transport.close()
  }
}
