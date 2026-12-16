import React, { useContext } from 'react'
import { QuoteContext } from './QuoteProvider'
import { Col, Row } from 'reactstrap'
import { LANG_CS, LANG_DE, LANG_IT } from '../../shared/constants'
import { OdkazNaZdroj } from './OdkazNaZdroj'
import { useLanguage } from '../Language'
import { getCity } from './utils'

export const Sources = () => {
  const { usedPublications } = useContext(QuoteContext)
  const { lang } = useLanguage()

  return (
    <Row>
      <Col>
        <h4>
          {lang === LANG_CS
            ? 'Použitá literatura'
            : lang === LANG_DE
              ? 'Quellenverzeichnis'
              : lang === LANG_IT
                ? 'Riferimenti'
                : 'Sources'}
          :
        </h4>
        <ol>
          {usedPublications.map(({ author, name, city, year, href }) => (
            <li key={`${author}: ${name}`}>
              <span>
                {author ? `${author}: ` : null}
                <i>
                  {href ? (
                    <OdkazNaZdroj href={href}>{name}</OdkazNaZdroj>
                  ) : (
                    name
                  )}
                </i>
                {(getCity(city, lang) || year) && ', '}
                {getCity(city, lang)} {year}
              </span>
            </li>
          ))}
        </ol>
      </Col>
    </Row>
  )
}
