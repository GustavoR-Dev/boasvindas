import { useState } from 'react'
import './style.css'
import { submitVisitante } from '../../services/visitantes'

const COMO_CONHECEU_OPTIONS = [
  'Indicação de amigo',
  'Internet/Redes Sociais',
  'Evento da igreja',
  'Passando em frente',
  'Outro',
]

const INITIAL_FORM = {
  nome: '',
  telefone: '',
  idade: '',
  estado_civil: '',
  como_conheceu: '',
}

function validate(form) {
  const errors = {}

  if (!form.nome.trim()) {
    errors.nome = 'Informe seu nome completo.'
  }

  if (!form.estado_civil.trim()) {
    errors.estado_civil = 'Informe seu estado civil.'
  }

  return errors
}

function WelcomeForm() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // { type: 'success' | 'error', message }
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus(null)

    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      const { ok, data } = await submitVisitante(form)

      if (ok && data.success) {
        setStatus({
          type: 'success',
          message: 'Recebemos seus dados! Em breve alguém da nossa equipe vai falar com você. 💙',
        })
        setForm(INITIAL_FORM)
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'Não foi possível enviar agora. Tente novamente em instantes.',
        })
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'Falha de conexão. Verifique sua internet e tente novamente.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="welcome-form">
      <div className="welcome-form__stripes" aria-hidden="true" />

      <div className="welcome-form__shell">
        <div className="welcome-form__header">
          <p className="welcome-form__subtitle">
            Preencha o formulário abaixo para fazer parte da nossa comunidade e receber novidades.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {status && (
            <div className={`welcome-form__status welcome-form__status--${status.type}`}>
              {status.message}
            </div>
          )}

          <div className={`field ${errors.nome ? 'field--invalid' : ''}`}>
            <label htmlFor="nome">
              Nome Completo<span className="field__req">*</span>
            </label>
            <input
              id="nome"
              type="text"
              placeholder="Seu nome completo"
              value={form.nome}
              onChange={handleChange('nome')}
              autoComplete="name"
            />
            {errors.nome && <span className="field__error">{errors.nome}</span>}
          </div>

          <div className="field">
            <label htmlFor="telefone">Telefone<span className="field__req">*</span></label>
            <input
              id="telefone"
              type="tel"
              placeholder="(00) 00000-0000"
              value={form.telefone}
              onChange={handleChange('telefone')}
              autoComplete="tel"
            />
          </div>

          <div className="field">
            <label htmlFor="idade">Idade</label>
            <input
              id="idade"
              type="number"
              min="0"
              max="120"
              placeholder="Sua idade"
              value={form.idade}
              onChange={handleChange('idade')}
            />
          </div>

          <div className={`field ${errors.estado_civil ? 'field--invalid' : ''}`}>
            <label htmlFor="estado_civil">
              Estado Civil
            </label>
            <input
              id="estado_civil"
              type="text"
              placeholder="Seu estado civil"
              value={form.estado_civil}
              onChange={handleChange('estado_civil')}
              autoComplete="civil-status"
            />
            {errors.estado_civil && <span className="field__error">{errors.estado_civil}</span>}
          </div>

          <div className="field">
            <label htmlFor="como">Como nos conheceu?</label>
            <select id="como" value={form.como_conheceu} onChange={handleChange('como_conheceu')}>
              <option value="">Selecione...</option>
              {COMO_CONHECEU_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <button className="welcome-form__submit" type="submit" disabled={submitting}>
            {submitting ? 'Enviando...' : 'Quero fazer parte'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default WelcomeForm