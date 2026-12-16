import { Col, Row } from 'reactstrap'
import React from 'react'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const NorimberskyRadVozovy = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="norimbersky-rad-vozovy" />
        <h4>
          Norimberský řád vozový z roku 1450
          <OdkazNaClanek id="norimbersky-rad-vozovy" />
        </h4>
        <p>Přeložila PhDr. Zdeňka Kopková</p>
        <p>
          Byl otištěn v <i>Chroniken der deutschen Städte</i>, Nürnberg, II, na
          stranách 252 až 254. Je v něm zmiňována výprava na Spalt, která
          skončila v červnu 1450.
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <b>Von dem zeug der wagenburg.</b>
        <ol>
          <li>
            Item darnach steht geschrieben, was man wägen und karren mitgenommen
            hat, die zu der wagenburg gehören, wenn man ausgezogen ist.
          </li>
          <li>
            Item man hat zu dem ersten mitgenommen 2 wagenpüchsen, die
            Widersteinin genannt, darzu 50 stein, die hat man geladen auf 3
            wägen, und{' '}
            <span className="note" title="V originále tamsail">
              darmseil
            </span>{' '}
            darzu; und an die zween püchsenwägen 16 pferd, und an ein jeden
            steinwagen 4 pferd.
          </li>
          <li>
            Item mer hat mitgenommen 3 wägen, darauf da lagen 3 püchsen mit
            einem kreuz, und auf jedlichem wagen 15 stein; an jedlichem wagen 4
            pferd.
          </li>
          <li>
            Item mer hat mitgenommen 2 karrenpüchsen mit zweien kreuzen, an
            einem karren 3 pferd, und zu jedlicher püchsen 25 stein, die soll
            man besunder legen auf einen wagen und 3 pferd daran.
          </li>
          <li>
            Item mer hat mitgenommen 7 karrenpüchsen mit einem kreuz, und an ein
            jedlichem karren pferd, und zu jedlicher püchsen 25 stein, die soll
            man besunder legen auf ein wagen und 4 pferd daran.
          </li>
          <li>
            Item mer hat mitgeführt 2 schermpüchsen auf karren, zu jedli- chem
            karren 20 pleikugeln, gezeichnet mit zwei strolen, die kugeln in
            ihrem trüchlein; an jedem karren 3 pferd.
          </li>
          <li>
            Item mer 4 karren mit pleipüchsen, die schiessen pleikugeln als die
            taubeneier; an jedlichem karren 2 pferd.
          </li>
          <li>
            Item wer aber, dass man her reisen wollt mit brennen oder feld zu
            slahen, so hat man nit als viel zeugs genommen als vor; sunder der
            püchsen soll man dester minner mit nehmen, ob es an ein treffen
            gieng, als vor <i>Spalt</i>, aber der stein hat man am halbteil
            genug.
          </li>
          <li>
            Item zum ersten hat man mitgenommen 2 wägen mit pulver und hauspfeil
            und feuerpfeil und feuerkugeln, an einem wagen 4 pferd.
          </li>
          <li>Item ein wagen mit pafesen und daran 4 pferd.</li>
          <li>
            Item zween wagen mit leitern, lang und kurz, bei 7, und an eim wagen
            4 pferd.
          </li>
          <li>Item zwei wägen mit mauerbanken, an einem wagen 4 pferd.</li>
          <li>
            Item man hat auch einem jedlichen geschrieben wagen geben ein ketten
            bei 1½ kloftern lang, ob man wollt ein wagenburg schliessen; und die
            ketten beschreib man, wenn man sie leiht, dass man sie wiss an ihm
            zu fordern.
          </li>
          <li>
            Item man hat auch einem jedlichen viertelmeister hie heim ge- sendt
            von der stadt zeug 25 spiess und 25 helmparten, dass sie die ihren
            hauptleuten antworteten oder liehen, ob man auszug, dass einer eim
            ein wehr liehe, der keine hätt oder gehaben möcht, als vor
            geschrieben ist.
          </li>
          <li>
            Item mer was bestellt zu einem jeden wagen ein grosse plahen, und
            wenn man auszohe, dass man die mitführet, ob sein not geschehe, dass
            man darein lüde.
          </li>
          <li>
            Item mer hat man bestellt zu jedem wagen, der an dem sold war, ein
            grosse lagelen; und wenn man auszohe, so musst sie der wagen- mann
            füllen mit wasser und auf den wagen legen, wann der wein was gar
            teuer; auch was bei einem jeden wagen ein haue und ein schaufel.
          </li>
          <li>
            Item dieselben wägen sammten sich am markt und den bott auf der
            Puchner und die aufdinger.
          </li>
          <li>
            Item mer hätt bestellt bretter, und wenn man auszoch, so mussten sie
            die bretter an die wägen hängen, und welcher sie nicht anhieng, dem
            gab man dieselben wochen kein sold.
            <Qt
              publication={PUBLICATIONS.TOMAN}
              href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:bab9ad31-14b9-402f-8533-bfb4dd580fd5"
            />
            <Qt
              publication={PUBLICATIONS.CHRONIKEN2}
              href="https://www.digitale-sammlungen.de/de/view/bsb10800625?page=270"
            />
          </li>
        </ol>
      </Col>
      <Col md={6}>
        <b>O smyslu vozové hradby.</b>
        <ol>
          <li>
            Item poté stojí psáno, jaké jsme vzali s&nbsp;sebou vozy a káry,
            které náleží k vozové hradbě, když jsme vyrazili.
          </li>
          <li>
            Item jako první jsme vzali s sebou 2 vozy s děly, zvané{' '}
            <i>Widersteinin</i>, k tomu 50 kamenů, které se naložily na tři
            vozy, a k tomu provaz ze střev; a u obou vozů s děly 16 koní a u
            jednoho vozu s kameny čtyři koně.
          </li>
          <li>
            Item navíc jsme vzali s sebou tři vozy, na kterých tam ležely tři
            děla s&nbsp;křížem, a na každém voze 15 kamenů; u každého vozu 4
            koně.
          </li>
          <li>
            Item navíc jsme vzali dvě komorové pušky (rychlice) se dvěma kříži,
            u jedné káry 3 koně, a ke každé houfnici 25 kamenů, jež je třeba
            položit jednotlivě na jeden vůz, a k&nbsp;tomu tři koně.
          </li>
          <li>
            Item navíc jsme vzali sedm komorových pušek s&nbsp;jedním křížem a u
            každé káry kůň a ke každému dělu 25 kamenů, jež je třeba položit
            jednotlivě na jeden vůz, a k&nbsp;tomu 4 koně.
          </li>
          <li>
            Item navíc jsme vzali s&nbsp;sebou dvě děla s&nbsp;dřevěným záklopem
            na vůz, ke každému vozu 20 olověných kulí, označených dvěma šípy;
            koule ve své truhličce; u každého vozu tři koně.
          </li>
          <li>
            Item navíc 4 vozy s&nbsp;děly, které střílí olověné kule jako holubí
            vejce; u každého vozu dva koně.
          </li>
          <li>
            Item kdo ale chce jet sem, aby zapálil nebo vyrazil do pole, nevezme
            si tolik věcí jako předtím; nýbrž o to méně děl musí vzít
            s&nbsp;sebou, ať se jedná o sraz jako před Spaltem, ale kamenů stačí
            polovina.
          </li>
          <li>
            Item jako první jsme vzali s&nbsp;sebou dva vozy s&nbsp;prachem,
            lehkými šipkami, zápalnými šípy a zápalnými kulemi, u&nbsp;jednoho
            vozu čtyři koně.
          </li>
          <li>Item jeden vůz s&nbsp;pavézami a k&nbsp;tomu čtyři koně.</li>
          <li>
            Item dva vozy s&nbsp;žebříky, dlouhým a krátkým, u 7, a u jednoho
            vozu čtyři koně.
          </li>
          <li>
            Item dva vozy s&nbsp;plnými dřevěnými bočnicemi, u jednoho vozu
            čtyři koně.
          </li>
          <li>
            Item ke každému uvedenému vozu se také přidal jeden řetěz u 1½ sáhu
            (asi 2.6 m) dlouhý; kdyby jeden chtěl uzavřít vozovou hradbu, a
            jeden tyto řetězy eviduje, že kdyby je půjčil, tak ať ví, u koho je
            požadovat zpět.
          </li>
          <li>
            Item každému správci čtvrti se zde poslalo z&nbsp;města 25 kopí a 25
            halaparten, které předají nebo půjčí svým hejtmanům, když vyrazí do
            pole, a jeden druhému půjčí zbraň, kterou nemá nebo by chtěl mít,
            jak je předem psáno.
          </li>
          <li>
            Item navíc se ke každému vozu objedná jedna velká plachta, která se
            vezme s&nbsp;sebou, když se vyrazí do pole, aby se v&nbsp;případě
            nouze do ní zabalili.
          </li>
          <li>
            Item navíc se objednal ke každému vozu velký sud; a když se
            vyrazilo, musel ho velitel vozu naplnit vodou a naložit na vůz,
            neboť víno bylo příliš drahé; také byla u každého vozu motyka a
            lopata.
          </li>
          <li>
            Item tytéž vozy se shromažďovaly na trhu a svolávali je Puchner a
            svolavatelé.
          </li>
          <li>
            Item navíc se objednaly desky, a když se vyrazilo, musely se desky
            zavěsit na vozy, a kdo je nezavěsil, ten v&nbsp;příslušné týdny
            nedostal žold.
          </li>
        </ol>
      </Col>
    </Row>
  </>
)
