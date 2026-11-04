import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { contactTimes, governorates, propertyStatuses, startTimeframes } from '../data/content.js'
import { buildWhatsAppUrl, isWhatsAppConfigured, normalizePhone, toLatinDigits } from '../lib/whatsapp.js'
import { saveLead } from '../lib/leads.js'
import { trackLead } from '../lib/metaPixel.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { WhatsAppIcon } from './Icons.jsx'

const initial = { name: '', phone: '', governorate: '', place: '', area: '', time: '', status: '', startDate: '', budget: '' }
const fieldOrder = ['name', 'phone', 'governorate', 'place', 'area', 'time', 'status', 'startDate', 'budget']

/** "١٥٠", "150 م", "120.5" → 150 / 120.5; anything else → NaN */
function parseArea(raw) {
  const cleaned = toLatinDigits(raw).replace(/[٫,]/g, '.').replace(/(م²|م2|م|m²|m2|sqm|m)\s*$/i, '').trim()
  return /^\d+(\.\d+)?$/.test(cleaned) ? Number(cleaned) : NaN
}

/** "٥٠٠٬٠٠٠", "500,000 جنيه", "EGP 500000" → 500000; anything else → NaN */
function parseBudget(raw) {
  const cleaned = toLatinDigits(raw).replace(/جنيه|egp/gi, '').replace(/[,٬\s]/g, '')
  return /^\d+$/.test(cleaned) ? Number(cleaned) : NaN
}

const arLabel = (options, id) => options.find((o) => o.id === id)?.ar ?? id

function validate(values, e) {
  const errors = {}
  const name = values.name.trim().replace(/\s+/g, ' ')
  if (!name) errors.name = e.nameRequired
  else if (name.length < 2 || !/\p{L}/u.test(name)) errors.name = e.nameInvalid

  if (!values.phone.trim()) errors.phone = e.phoneRequired
  else if (!normalizePhone(values.phone).ok) errors.phone = e.phoneInvalid

  if (!values.governorate) errors.governorate = e.governorateRequired
  if (values.place.trim().length < 2) errors.place = e.placeRequired

  if (!values.area.trim()) errors.area = e.areaRequired
  else {
    const area = parseArea(values.area)
    if (!(area >= 5 && area <= 100000)) errors.area = e.areaInvalid
  }

  if (!values.time) errors.time = e.timeRequired
  if (!values.status) errors.status = e.statusRequired
  if (!values.startDate) errors.startDate = e.startDateRequired
  if (!values.budget.trim()) errors.budget = e.budgetRequired
  else if (!(parseBudget(values.budget) >= 10000)) errors.budget = e.budgetInvalid
  return errors
}

/**
 * Consultation request card (shown in the hero) → Google Sheet + WhatsApp handoff.
 * A valid request is saved to the office's sheet (src/lib/leads.js) and placed into
 * a pre-filled WhatsApp message that the visitor chooses to send.
 */
export default function ConsultationForm({ className = '' }) {
  const { t, lang } = useLang()
  const f = t.form
  const uid = useId()
  const formRef = useRef(null)
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [handoffUrl, setHandoffUrl] = useState('')
  const configured = isWhatsAppConfigured()

  // Re-translate visible errors when the language changes
  useEffect(() => {
    if (submitted) setErrors(validate(values, f.errors))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])

  // Any "#contact" link (navbar CTA, footer…) scrolls here and puts the cursor in the first field
  useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest?.('a[href="#contact"]')) return
      setTimeout(() => formRef.current?.elements.name?.focus({ preventScroll: true }), 700)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (submitted) setErrors(validate(next, f.errors))
    setHandoffUrl('')
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    const errs = validate(values, f.errors)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = fieldOrder.find((k) => errs[k])
      formRef.current?.elements[first]?.focus()
      return
    }
    if (!configured) return

    const label = (options, id) => options.find((o) => o.id === id)?.[lang] ?? id
    const message = t.whatsapp.consultation({
      name: values.name.trim().replace(/\s+/g, ' '),
      phone: normalizePhone(values.phone).e164,
      governorate: label(governorates, values.governorate),
      place: values.place.trim().replace(/\s+/g, ' '),
      area: parseArea(values.area),
      time: label(contactTimes, values.time),
      status: label(propertyStatuses, values.status),
      startDate: label(startTimeframes, values.startDate),
      budget: parseBudget(values.budget).toLocaleString('en-US'),
    })
    const url = buildWhatsAppUrl(message)
    setHandoffUrl(url)
    trackLead('consultation_form') // validated request handed to WhatsApp — no form contents are sent
    // The sheet always stores Arabic labels so filters work across both site languages
    saveLead({
      name: values.name.trim().replace(/\s+/g, ' '),
      phone: normalizePhone(values.phone).e164,
      governorate: arLabel(governorates, values.governorate),
      place: values.place.trim().replace(/\s+/g, ' '),
      area: parseArea(values.area),
      time: arLabel(contactTimes, values.time),
      status: arLabel(propertyStatuses, values.status),
      startDate: arLabel(startTimeframes, values.startDate),
      budget: parseBudget(values.budget),
      lang,
      website: formRef.current?.elements.website?.value || '',
    })

    // Opens the WhatsApp app on phones, or WhatsApp Web / wa.me on desktop
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url // pop-up blocked → open in the same tab
  }

  const field = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    onChange,
    required: true,
    'aria-invalid': Boolean(errors[name]) || undefined,
    'aria-describedby': errors[name] ? `${uid}-${name}-error` : undefined,
  })

  const inputClass = (name) =>
    `w-full border-0 border-b bg-transparent px-0 pb-2.5 pt-1.5 text-base font-light text-ink outline-none transition-colors duration-300 placeholder:text-muted/50 focus:border-bronze focus:ring-0 ${
      errors[name] ? 'border-red-700/70' : 'border-ink/20'
    }`

  return (
    <div id="contact" className={`scroll-mt-24 bg-paper text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] ${className}`}>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="p-6 sm:p-8 lg:p-9" aria-labelledby={`${uid}-title`} aria-describedby={`${uid}-note`}>
        <p className="eyebrow text-bronze">{f.eyebrow}</p>
        <h2 id={`${uid}-title`} className="mt-3 font-display text-2xl font-light leading-snug sm:text-[1.75rem]">
          {f.title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted">{f.text}</p>

        {/* Spam trap: hidden from people, bots fill it and the sheet ignores those requests */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <div className="mt-7 space-y-5">
          <div>
            <label htmlFor={`${uid}-name`} className="text-xs text-muted">
              {f.name} <span className="text-bronze" aria-hidden="true">*</span>
            </label>
            <input {...field('name')} type="text" autoComplete="name" maxLength={80} placeholder={f.namePlaceholder} className={inputClass('name')} />
            <FieldError id={`${uid}-name-error`} message={errors.name} />
          </div>

          <div>
            <label htmlFor={`${uid}-phone`} className="text-xs text-muted">
              {f.phone} <span className="text-bronze" aria-hidden="true">*</span>
            </label>
            <input
              {...field('phone')}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={22}
              dir="ltr"
              placeholder="01X XXXX XXXX"
              aria-describedby={[`${uid}-phone-hint`, errors.phone && `${uid}-phone-error`].filter(Boolean).join(' ')}
              className={`${inputClass('phone')} rtl:text-right`}
            />
            <p id={`${uid}-phone-hint`} className="mt-1.5 text-[0.7rem] text-muted/80">
              {f.phoneHint}
            </p>
            <FieldError id={`${uid}-phone-error`} message={errors.phone} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-governorate`} className="text-xs text-muted">
                {f.governorate} <span className="text-bronze" aria-hidden="true">*</span>
              </label>
              <Select {...field('governorate')} placeholder={f.governoratePlaceholder} options={governorates} lang={lang} className={inputClass('governorate')} />
              <FieldError id={`${uid}-governorate-error`} message={errors.governorate} />
            </div>

            <div>
              <label htmlFor={`${uid}-place`} className="text-xs text-muted">
                {f.place} <span className="text-bronze" aria-hidden="true">*</span>
              </label>
              <input {...field('place')} type="text" autoComplete="address-level2" maxLength={80} placeholder={f.placePlaceholder} className={inputClass('place')} />
              <FieldError id={`${uid}-place-error`} message={errors.place} />
            </div>
          </div>

          <div>
            <label htmlFor={`${uid}-area`} className="text-xs text-muted">
              {f.area} ({f.areaUnit}) <span className="text-bronze" aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <input {...field('area')} type="text" inputMode="decimal" maxLength={10} placeholder={f.areaPlaceholder} className={`${inputClass('area')} pe-10`} />
              <span className="pointer-events-none absolute end-0 top-1/2 -translate-y-1/2 text-sm text-muted" aria-hidden="true">
                {f.areaUnit}
              </span>
            </div>
            <FieldError id={`${uid}-area-error`} message={errors.area} />
          </div>

          <div>
            <label htmlFor={`${uid}-time`} className="text-xs text-muted">
              {f.time} <span className="text-bronze" aria-hidden="true">*</span>
            </label>
            <Select {...field('time')} placeholder={f.timePlaceholder} options={contactTimes} lang={lang} className={inputClass('time')} />
            <FieldError id={`${uid}-time-error`} message={errors.time} />
          </div>

          <div>
            <label htmlFor={`${uid}-status`} className="text-xs text-muted">
              {f.status} <span className="text-bronze" aria-hidden="true">*</span>
            </label>
            <Select {...field('status')} placeholder={f.statusPlaceholder} options={propertyStatuses} lang={lang} className={inputClass('status')} />
            <FieldError id={`${uid}-status-error`} message={errors.status} />
          </div>

          <div>
            <label htmlFor={`${uid}-startDate`} className="text-xs text-muted">
              {f.startDate} <span className="text-bronze" aria-hidden="true">*</span>
            </label>
            <Select {...field('startDate')} placeholder={f.startDatePlaceholder} options={startTimeframes} lang={lang} className={inputClass('startDate')} />
            <FieldError id={`${uid}-startDate-error`} message={errors.startDate} />
          </div>

          <div>
            <label htmlFor={`${uid}-budget`} className="text-xs text-muted">
              {f.budget} <span className="text-bronze" aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <input {...field('budget')} type="text" inputMode="numeric" maxLength={18} placeholder={f.budgetPlaceholder} className={`${inputClass('budget')} pe-12`} />
              <span className="pointer-events-none absolute end-0 top-1/2 -translate-y-1/2 text-sm text-muted" aria-hidden="true">
                {f.budgetUnit}
              </span>
            </div>
            <FieldError id={`${uid}-budget-error`} message={errors.budget} />
          </div>
        </div>

        <button type="submit" className="btn-dark group mt-8 w-full !py-4 text-base">
          <WhatsAppIcon className="h-5 w-5" />
          {f.submit}
        </button>
        <p id={`${uid}-note`} className="mt-3 text-center text-xs text-muted">
          {f.note}
        </p>

        {!configured && (
          <p role="alert" className="mt-5 border border-red-800/30 bg-red-50 p-3 text-xs leading-6 text-red-900">
            {f.notConfigured}
          </p>
        )}

        <AnimatePresence>
          {handoffUrl && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 border-s-2 border-bronze bg-sand/60 p-4 text-sm leading-7"
            >
              {f.readyA} <strong>{f.readySend}</strong> {f.readyB}
              <br />
              <span className="text-muted">{f.notOpened} </span>
              {/* Retry link for the same request: already counted as a Lead, so not tracked as Contact */}
              <a href={handoffUrl} target="_blank" rel="noopener noreferrer" data-pixel-ignore className="font-medium text-bronze underline underline-offset-4">
                {f.openAgain}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  )
}

/** Underlined select matching the text inputs; option values are ids, labels follow the language. */
function Select({ placeholder, options, lang, className, ...props }) {
  return (
    <div className="relative">
      <select {...props} className={`${className} cursor-pointer appearance-none pe-7 ${props.value ? '' : 'text-muted/60'}`}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.id} value={o.id} className="text-ink">
            {o[lang]}
          </option>
        ))}
      </select>
      <svg viewBox="0 0 24 24" className="pointer-events-none absolute end-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  )
}

function FieldError({ id, message }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1.5 text-xs leading-6 text-red-800"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  )
}
