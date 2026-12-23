import React, { FormEvent, useId, useState } from 'react'
import {
  Alert,
  Button,
  Col,
  Form,
  FormFeedback,
  FormGroup,
  FormText,
  Input,
  Label,
  Row,
} from 'reactstrap'
import {
  LIMITY,
  overDar,
  PoleDaru,
  ZalozenyDar,
} from '../../shared/dary/validace'
import { Language } from '../../types'
import { DarTexts } from './texts'
import styles from './Payment.module.scss'

type Pole =
  | 'email'
  | 'amount'
  | 'name'
  | 'company'
  | 'ico'
  | 'street'
  | 'city'
  | 'zip'
  | 'country'

const PRAZDNY: Record<Pole, string> = {
  email: '',
  amount: '',
  name: '',
  company: '',
  ico: '',
  street: '',
  city: '',
  zip: '',
  country: '',
}

// Formulář „Chci potvrzení o daru“: e-mail (povinný), nepovinná částka a údaje dárce pro potvrzení. Odešle je
// na /api/dar/zalozit a vrácený dar (VS, QR kódy) předá komponentě Payment.
export const DarForm = ({
  lang,
  texts,
  onCreated,
}: {
  lang: Language
  texts: DarTexts
  onCreated: (dar: ZalozenyDar, email: string) => void
}) => {
  const id = useId()
  const [values, setValues] = useState(PRAZDNY)
  const [company, setCompany] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [invalid, setInvalid] = useState<PoleDaru[]>([])
  const [error, setError] = useState<string | null>(null)
  const [sending, setSending] = useState(false)

  const field = (
    pole: Pole,
    label: string,
    props: React.ComponentProps<typeof Input> = {}
  ) => (
    <FormGroup>
      <Label for={`${id}-${pole}`}>{label}</Label>
      <Input
        id={`${id}-${pole}`}
        name={pole}
        value={values[pole]}
        invalid={invalid.includes(pole)}
        maxLength={pole in LIMITY ? LIMITY[pole as keyof typeof LIMITY] : 20}
        onChange={(e) => setValues({ ...values, [pole]: e.target.value })}
        {...props}
      />
      <FormFeedback>{texts.errors[pole]}</FormFeedback>
    </FormGroup>
  )

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (sending) return
    const body = { ...values, firma: company, lang, web: honeypot }
    const check = overDar(body)
    if (check.ok === false) {
      setInvalid(check.pole)
      return
    }
    setInvalid([])
    setError(null)
    setSending(true)
    try {
      const res = await fetch('/api/dar/zalozit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json().catch(() => null)
      if (res.ok && data?.variableSymbol) {
        onCreated(data as ZalozenyDar, check.udaje.email)
        return
      }
      if (res.status === 400 && data?.pole?.length) setInvalid(data.pole)
      else
        setError(res.status === 429 ? texts.errors.limit : texts.errors.general)
    } catch {
      setError(texts.errors.general)
    } finally {
      setSending(false)
    }
  }

  return (
    <Form className={styles.form} noValidate onSubmit={submit}>
      <p>{texts.formIntro}</p>
      <Row>
        <Col sm={7}>
          {field('email', texts.email, {
            type: 'email',
            required: true,
            autoComplete: 'email',
          })}
        </Col>
        <Col sm={5}>
          <FormGroup>
            <Label for={`${id}-amount`}>{texts.amount}</Label>
            <div className={styles.amount}>
              <Input
                id={`${id}-amount`}
                name="amount"
                inputMode="decimal"
                autoComplete="off"
                maxLength={12}
                value={values.amount}
                invalid={invalid.includes('amount')}
                aria-describedby={`${id}-amount-help`}
                onChange={(e) =>
                  setValues({ ...values, amount: e.target.value })
                }
              />
              <span>{texts.currency}</span>
            </div>
            {invalid.includes('amount') ? (
              <div className="invalid-feedback d-block">
                {texts.errors.amount}
              </div>
            ) : (
              <FormText id={`${id}-amount-help`}>{texts.amountHelp}</FormText>
            )}
          </FormGroup>
        </Col>
      </Row>
      <FormGroup check className="mb-3">
        <Input
          id={`${id}-company`}
          type="checkbox"
          checked={company}
          onChange={(e) => setCompany(e.target.checked)}
        />
        <Label check for={`${id}-company`}>
          {texts.asCompany}
        </Label>
      </FormGroup>
      <Row>
        {company ? (
          <>
            <Col sm={8}>
              {field('company', texts.companyName, {
                autoComplete: 'organization',
              })}
            </Col>
            <Col sm={4}>
              {field('ico', texts.ico, {
                inputMode: 'numeric',
                autoComplete: 'off',
              })}
            </Col>
          </>
        ) : (
          <Col sm={12}>
            {field('name', texts.name, { autoComplete: 'name' })}
          </Col>
        )}
      </Row>
      <p className={styles.subheading}>
        {company ? texts.seat : texts.address}
      </p>
      <Row>
        <Col sm={12}>
          {field('street', texts.street, { autoComplete: 'address-line1' })}
        </Col>
        <Col sm={4}>
          {field('zip', texts.zip, { autoComplete: 'postal-code' })}
        </Col>
        <Col sm={8}>
          {field('city', texts.city, { autoComplete: 'address-level2' })}
        </Col>
        <Col sm={12}>
          {field('country', texts.country, { autoComplete: 'country-name' })}
        </Col>
      </Row>
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={`${id}-web`}>{texts.honeypot}</label>
        <input
          id={`${id}-web`}
          name="web"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>
      <p className={styles.note}>{texts.optional}</p>
      <p className={styles.note}>{texts.privacy}</p>
      {error && (
        <Alert color="danger" fade={false}>
          {error}
        </Alert>
      )}
      <Button type="submit" color="dark" disabled={sending}>
        {sending ? texts.sending : texts.submit}
      </Button>
    </Form>
  )
}
