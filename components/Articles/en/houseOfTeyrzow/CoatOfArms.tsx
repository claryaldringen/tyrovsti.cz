import { Col, Row } from 'reactstrap'
import React from 'react'
import { ImageWithTitle } from '../../../ImageWithTitle'
import { Cit } from '../../../Citation'
import { PUBLICATIONS } from '../../../../shared/constants'
import { Qt } from '../../../Quote/Qt'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const CoatOfArms = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="coat-of-arms" />
        <h4>
          Coat of Arms
          <OdkazNaClanek id="coat-of-arms" />
        </h4>
      </Col>
    </Row>
    <Row>
      <Col>
        <p>
          I would like to thank Michal Kacl, Jan Škvrňák, Jan Boukal and Markéta
          Poskočilová for their help with the research.
        </p>
        <p>
          According to Sedláček, Jobst of Einsiedl received his coat of arms{' '}
          <Cit>bezpochyby za krále Ladislava</Cit> (undoubtedly under King
          Ladislaus); its augmentation by King Frederick III of 23 November 1455
          is recorded in Chmel&apos;s regesta (no. 3452), and Sedláček included
          it in his list of grants of arms from the years 1439–1456.
          <Qt
            publication={PUBLICATIONS.SEDLACEK_HERALDIKA1}
            href="https://kramerius5.nkp.cz/view/uuid:d6b3bfb0-3f08-11e4-bc3a-005056827e51?page=uuid:b6070390-f000-11e9-9a61-005056827e52"
            note="p. 90"
          />
          <Qt
            publication={PUBLICATIONS.OTTO25}
            href="https://kramerius5.nkp.cz/view/uuid:7e11fe20-043e-11e5-95ff-5ef3fc9bb22f?page=uuid:c0908a40-1452-11e5-ac49-005056825209"
            note="p. 154"
          />{' '}
          Vojtěch Král of Dobrá Voda cites the Týřovský arms among the examples
          in which the eagle was granted{' '}
          <Cit>jakožto znamení zvláštní císařské milosti</Cit> (as a token of
          special imperial favour) – in the 1st and 4th fields of a{' '}
          <Cit>štípeného a dvakráte děleného štítu</Cit> (shield party per pale
          and twice per fess).
          <Qt publication={PUBLICATIONS.KRAL_HERALDIKA} note="p. 136" />
        </p>
        <p>
          The description of the Týřovský coat of arms varies considerably among
          individual authors. August Sedláček in Českomoravská heraldika writes
          that{' '}
          <Cit>
            z Enzidle Týřovští měli štít křížem rozdělený v 1. a 4. poli napříč
            děleném nahoře černého orla v bílém, ve zpod v bílém tři pruhy
            pošikem, v 2. a 3. poli modrém tři duty bílé špičkami k sobě a na
            tři strany se rozbíhající, nad štítem dvě helmy s přikryvadly
            modrými a bílými s poprsím muže v modrém oděvu se zlatým lemováním,
            levou s přikr. červenými a bílými s vysokým červeným kloboukem s
            bílou ohnutou střechou a (černou) kytou.
          </Cit>{' '}
          (the Týřovskýs of Einsiedl had a shield quarterly divided, in the 1st
          and 4th fields per fess, in chief a black eagle in white, in base in
          white three bends, in the 2nd and 3rd azure fields three white ostrich
          feathers pointing towards each other and diverging in three
          directions, above the shield two helms with blue and white mantling
          with the bust of a man in blue dress with gold edging, on the left
          with red and white mantling with a tall red hat with a white curved
          brim and a (black) plume.)
          <Qt
            publication={PUBLICATIONS.SEDLACEK_HERALDIKA2}
            href="https://kramerius5.nkp.cz/view/uuid:b5251ae0-2457-11e4-8e0d-005056827e51?page=uuid:31c098d0-418c-11e4-bdb5-005056825209"
            note="p. 120"
          />
        </p>
        <p>Rudolf Jan Meraviglia-Crivelli in Der Böhmische Adel states:</p>
      </Col>
    </Row>
    <Row>
      <Col>
        <p>
          <Cit>
            Wappen: Gespalten und zweimal geteilt; 1. u. 2. in Silber ein
            schwarzer Doppeladler; 2. u. 5. in Blau drei silberne, in Deichsel
            gestellte Straussenfedern; 3. u. 6. in Silber zwei rothe
            Schrägrechtsbalken. - Zwei Helme: I aus der Helmrone, eine
            schwarzgekleidete Jungfrau mit offenen goldenen Haar, welche sich
            mit beiden Händen eine goldene Krone auf das Haupt setzt; Decken:
            blau-silbern - II. hoher, rother Heidenhut mit weissem Stulp und
            oben mit sieben schwarzen Hahnenfedern besteckt; Decken:
            Roth-silbern.
          </Cit>
          <Qt publication={PUBLICATIONS.MERAVIGLIA} note="p. 39–40, pl. 31" />
        </p>
      </Col>
      <Col>
        <p>
          Arms: Party per pale and twice per fess; in the 1st and 2nd argent
          fields a sable double-headed eagle; in the 2nd and 5th azure fields
          three argent ostrich feathers arranged in pall; in the 3rd and 6th
          argent fields two gules bends. — Two helms: I. from the helm crown, a
          sable-clad maiden with flowing golden hair, placing upon her head a
          golden crown with both hands; mantling: azure-argent — II. a tall
          gules heathen hat with argent cuff and seven sable cock feathers on
          top; mantling: gules-argent.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <p>
          From the seal of Jobst von Einsiedl and most of the surviving coats of
          arms of the Týřovský family, it is clear that the depiction of the
          bends in a separate field is rather the invention of whoever depicted
          the arms. It appears only on a single depiction of the Týřovský coat
          of arms, namely on the arms of Dorota Polyxena Kateřina Kokořovská,
          née Týřovská, and thereafter only on depictions created after the
          extinction of the family. Sedláček himself in his blazon states that
          the shield is divided into only 4 fields and at the same time that the
          1st and 4th are secondarily divided per fess.
        </p>
        <p>
          The eagles are never depicted in full, but rather than being
          intentional, this is a practical matter — a whole eagle simply does
          not fit in the field. Thus, the eagle is variously depicted either
          almost complete, just without claws (tombstone of Jindřich, seal and
          tombstone of Jakub Jindřich, relief of Dorota Polyxena Kateřina
          Kokořovská of Kokořov, née Týřovská) or only its bust (seal of Jobst
          von Einsiedl, armorial of Lucas Cranach the Younger, arms on the
          cartouche in the church in Milíčov).
        </p>
        <p>
          Given the minimal number of surviving colour depictions directly from
          the time before the extinction of the Týřovský family, determining the
          colours of the arms is somewhat more complex. Let us begin with the
          left helm and its respective crest, which is a Tartar hat, whose
          colour is agreed upon by both the blazon from Sedláček and
          Meraviglia-Crivelli, as well as the depictions by Cranach the Younger
          and from the altar in Milíčov. From the depictions by Cranach, from
          the Milíčov altar and from the relief of Dorota Polyxena Kateřina
          Kokořovská, we can conclude that the hat was additionally divided per
          pale, with only one half being red while the other was argent, which
          would also correspond to the colour of the respective mantling, whose
          colours also agree in the blazons and the depictions. The blazons and
          Cranach&apos;s depiction also agree on the argent/white colour of the
          mantling on the right helm. Where, however, the blazons (and modern
          depictions of the arms) disagree with period depictions are the
          colours of the charges on the shield. It seems that the problem arose
          when matching the mantling colours with the charges on the shield,
          when the azure-argent scheme was probably incorrectly assigned to the
          feathers in the 2nd and 3rd fields and the gules-argent scheme to the
          bends (bars) in the 1st and 4th fields. I have deliberately not
          mentioned the crest on the right helm, which is a man in blue dress
          according to Sedláček, or a sable-clad maiden placing a crown on her
          head according to Meraviglia-Crivelli. From both colour and non-colour
          depictions, it is clear that the man can be immediately dismissed.
          Cranach the Younger correctly assigned the maiden to the bends,
          meaning his maiden, the bends and the corresponding mantling are of
          the same blue colour. It is possible that Cranach took the blue colour
          from the bends of the arms of Kožlany, which Jobst von Einsiedl
          obtained for the town in 1472
          <Qt
            publication={PUBLICATIONS.KOCKA1}
            href="https://kramerius5.nkp.cz/view/uuid:cbd24070-4608-11ed-b64c-005056827e52?page=uuid:85055638-c5cd-4b57-bd54-93a437e6ce73&fulltext=1472"
          />
          , and which reportedly adopted its bends from the arms of its
          overlord. <Qt publication={PUBLICATIONS.PELANT} /> Sedláček too, in
          his entry on Kožlany, writes that in 1472 Vladislaus II augmented the
          arms of the town <Cit>o rodinný znak Týřovských z Ensidle</Cit> (with
          the family arms of the Týřovskýs of Einsiedl), and describes them:{' '}
          <Cit>
            štít na příč rozpůlený; v dolní polovici 2 pruhy stříbrné a 2
            červené pošikem položené, v hor. polovici barvy modré vystupuje
            polovina kozla barvy stříbrné, držící sekeru
          </Cit>{' '}
          (a shield parted per fess; in the lower half 2 argent and 2 gules
          bends, in the upper azure half issues a demi-goat argent holding an
          axe).
          <Qt
            publication={PUBLICATIONS.OTTO14}
            href="https://kramerius5.nkp.cz/view/uuid:7e11fe20-043e-11e5-95ff-5ef3fc9bb22f?page=uuid:00846670-05b3-11e5-95ff-5ef3fc9bb22f"
            note="p. 1060"
          />
          More correct, however, would be the variant from Milíčov, where the
          maiden, the corresponding mantling and the bends are all sable. It is
          interesting that this is also the only contemporary depiction where
          the maiden places a crown on her head.
        </p>
        <p>
          A word on the armorial itself: it is the manuscript German MS 2 in the
          John Rylands Library in Manchester, commissioned in 1565 by Elector
          August of Saxony from Lucas Cranach the Younger in Wittenberg.
          Cranach&apos;s workshop did not compose it afresh, however – it copied
          an older Habsburg armorial of about 1500 dedicated to Bianca Maria
          Sforza. The depiction of the Týřovský arms thus goes back
          iconographically to a time only a quarter of a century after
          Jobst&apos;s death, and to the very court that had augmented the arms
          in 1455; it is probably their earliest coloured depiction. The arms
          are placed among the Bohemian and Austrian lords, immediately after
          the dukes of Poděbrady.
          <Qt publication={PUBLICATIONS.POPE2018} />
          <Qt publication={PUBLICATIONS.RYLANDS_MS2} note="Fol. 173" />
        </p>
        <p>
          Two points need clarifying. First, the reversal of the quarters is not
          a systematic feature of the manuscript: the Saxon electoral shield,
          the Poděbrady arms and the Lamberg arms on the same page are all
          correctly oriented, whereas the Švamberk arms (the swan facing
          heraldic sinister) and those of the Hasištejn Lobkovices (quarters
          swapped just as with the Týřovský) are reversed too. The error thus
          most likely lay in the exemplar, which Cranach&apos;s workshop copied
          faithfully. Second, the bare label <i>Einsiedell</i> invites confusion
          with the Saxon lords of Einsiedel (Gnandstein, Scharfenstein), of whom
          Meraviglia-Crivelli writes that the family was{' '}
          <Cit>auch im Meissnischen ansässig</Cit> (also settled in the Meissen
          lands). Sedláček explicitly rejects this in Otto&apos;s Encyclopaedia
          – the family is{' '}
          <Cit>
            rozdílný od hrabat z Einsiedlu v Německu žijících i krví i erbem
          </Cit>{' '}
          (distinct from the counts of Einsiedel living in Germany both in blood
          and in arms) – and the armorial proves him right: the Saxon Einsiedels
          appear in it separately, on fol. 158 among the knights of Meissen,
          with their canting arms of a hermit in a habit with staff, hoe and
          rosary on a golden shield, which share not a single charge with the
          Týřovský arms.
          <Qt publication={PUBLICATIONS.RYLANDS_MS2} note="Fol. 158" />
          <Qt publication={PUBLICATIONS.MERAVIGLIA} note="p. 39" />
          <Qt publication={PUBLICATIONS.OTTO25} note="p. 154" />
        </p>
        <p>
          The correct blazon therefore most likely reads:
          <br />A quartered shield where the 1st and 4th fields are per fess,
          with a sable eagle issuant or salient on an or background in chief and
          two sable bends on an argent background in base. In the 2nd and 3rd
          gules fields are three argent ostrich feathers pointing towards each
          other and diverging. Above the shield are two helms with crowns; the
          left with gules-argent mantling, from which rises a per pale tall
          Tartar hat with a sable or argent plume, its sinister half argent and
          dexter half gules. The right helm has sable-or mantling and in the
          crest a sable-clad maiden, either crowned or placing a golden crown on
          her head.
          <Qt publication={PUBLICATIONS.BUBEN} />
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="nahrobek.jpg"
        width={1062}
        height={1920}
        title="The depiction of the Týřovský coat of arms from 1556 on the tombstone of Jindřich Týřovský in the Church of St. Nicholas in Jince."
      />
      <ImageWithTitle
        md={4}
        src="erb-cranach.jpg"
        width={852}
        height={1057}
        title={
          <>
            The Týřovský arms (labelled merely <i>Einsiedell</i>) in the
            armorial from the workshop of Lucas Cranach the Younger, Wittenberg
            1565 (Manchester, John Rylands Library, German MS 2, fol. 173),
            copied from an older Habsburg armorial of about 1500. The quarters
            are reversed compared with all other depictions, probably already in
            the exemplar.
          </>
        }
      />
      <ImageWithTitle
        md={4}
        src="erb-pecet.jpg"
        width={655}
        height={652}
        title="The Týřovský coat of arms on the seal of Jakub (Jindřich) Týřovský from 25 April 1616."
      />
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="erb-nahrobek-milicov.jpg"
        width={900}
        height={675}
        title="The Týřovský coat of arms on the tombstone of Jakub Jindřich Týřovský of Einsiedl from 1618."
      />
      <ImageWithTitle
        md={4}
        src="erb-stahlavy.jpg"
        width={315}
        height={589}
        title="The coat of arms of Dorota Polyxena Kateřina Kokořovská of Kokořov, née Týřovská of Einsiedl, on the relief at the Church of St. Adalbert in Šťáhlavy, between 1637 and 1640."
      />
      <ImageWithTitle
        md={4}
        src="erb-oltar-milicov.jpg"
        width={640}
        height={480}
        title="The Týřovský coat of arms on the cartouche from the altar of the Church of St. Peter in Chains in Milíčov from 1665."
      />
    </Row>
  </>
)
