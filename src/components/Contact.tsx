import { Mail, Linkedin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import type { ChangeEvent } from 'react';
import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Magnetic } from './fx/Magnetic';
import { SectionLabel } from './SectionLabel';

// ─── Reemplaza esto con tu clave de Web3Forms ───────────────────────────────
// 1. Ve a https://web3forms.com
// 2. Ingresa isacarrascalcc@gmail.com
// 3. Revisa tu Gmail y copia la clave que te enviaron
// 4. Pégala aquí:
const WEB3FORMS_KEY = '2ed5c1f0-c125-4cbb-b33c-e9d7dae79595';
// ────────────────────────────────────────────────────────────────────────────

type Status = 'idle' | 'loading' | 'success' | 'error';

export function Contact() {
  const { t, language } = useApp();
  const es = language === 'es';

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const headRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: headRef, offset: ['start end', 'end start'] });
  const headX = useTransform(scrollYProgress, [0, 1], ['8%', '-18%']);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio Contact: mensaje de ${formData.name}`,
          from_name: formData.name,
          ...formData,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const field =
    'peer w-full border-0 border-b border-ink/20 bg-transparent px-0 pb-3 pt-6 text-lg text-ink placeholder-transparent transition-colors focus:border-signal focus:outline-none focus:ring-0 disabled:opacity-60';
  const floatLabel =
    'pointer-events-none absolute left-0 top-6 font-mono text-xs uppercase tracking-[0.2em] text-ink/50 transition-all peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-signal peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px]';

  return (
    <section id="contact" className="sheet relative mx-2 overflow-hidden rounded-[2rem] py-28 md:mx-4 md:rounded-[3rem] md:py-40">
      <div className="mx-auto max-w-[1480px] px-5 md:px-10">
        <SectionLabel sheet index="05">{t('contact.heading')}</SectionLabel>
      </div>

      {/* Kinetic headline */}
      <div ref={headRef} className="overflow-hidden">
        <motion.h2 style={{ x: headX }} className="whitespace-nowrap text-[22vw] font-semibold leading-[0.85] tracking-[-0.06em] md:text-[15vw]">
          {t('contact.title')} <span className="font-serif font-normal italic text-signal">↘</span>{' '}
          <span className="text-outline font-serif font-normal italic">{es ? 'hablemos' : "let's talk"}</span>
        </motion.h2>
      </div>

      <div className="mx-auto mt-16 grid max-w-[1480px] gap-16 px-5 md:mt-24 md:px-10 lg:grid-cols-[1fr_1.2fr]">
        {/* Info */}
        <div className="flex flex-col justify-between gap-12">
          <div>
            <p className="max-w-md text-xl font-light leading-relaxed text-ink/75 md:text-2xl">
              {t('contact.subtitle')}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/55">{t('contact.intro')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-8">
            <Magnetic strength={0.45}>
              <a
                href="mailto:contact.isabelcarrascal@gmail.com"
                data-cursor="mail"
                className="group flex h-40 w-40 flex-col items-center justify-center gap-1 rounded-full bg-signal text-ink transition-colors duration-500 hover:bg-acid md:h-48 md:w-48"
              >
                <Mail className="h-6 w-6 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">{es ? 'Escríbeme' : 'Email me'}</span>
              </a>
            </Magnetic>
            <div className="space-y-3 text-sm">
              <a href="mailto:contact.isabelcarrascal@gmail.com" className="group flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Email</span>
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                  contact.isabelcarrascal@gmail.com
                </span>
              </a>
              <a href="https://linkedin.com/in/isabelcarrascal" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
                <Linkedin className="h-3.5 w-3.5 text-ink/40" />
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                  linkedin.com/in/isabelcarrascal
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-[2rem] border border-ink/10 bg-paper p-7 md:p-12">
          <div className="mb-8 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50">
            <span>{t('contact.form.title')}</span>
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-acid" />{es ? 'Respondo rápido' : 'Quick reply'}</span>
          </div>

          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-start gap-4 py-10"
            >
              <CheckCircle className="h-12 w-12 text-acid" />
              <h4 className="text-3xl font-medium tracking-tight">{es ? '¡Mensaje enviado!' : 'Message sent!'}</h4>
              <p className="max-w-xs text-sm text-ink/60">
                {es
                  ? 'Gracias por escribirme. Te respondo a la brevedad posible.'
                  : "Thanks for reaching out. I'll get back to you as soon as possible."}
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-2 rounded-full border border-current/20 px-6 py-2.5 text-sm font-medium transition-colors hover:border-signal hover:text-signal"
              >
                {es ? 'Enviar otro mensaje' : 'Send another message'}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {status === 'error' && (
                <div className="flex items-center gap-3 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-600">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  {es
                    ? 'Hubo un error al enviar. Intenta de nuevo o escríbeme directamente a isacarrascalcc@gmail.com'
                    : 'Something went wrong. Please try again or email me directly at isacarrascalcc@gmail.com'}
                </div>
              )}

              <div className="grid gap-8 md:grid-cols-2">
                <div className="relative">
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required
                    disabled={status === 'loading'} className={field} placeholder={t('contact.form.namePlaceholder')} />
                  <label htmlFor="name" className={floatLabel}>{t('contact.form.name')}</label>
                </div>
                <div className="relative">
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required
                    disabled={status === 'loading'} className={field} placeholder={t('contact.form.emailPlaceholder')} />
                  <label htmlFor="email" className={floatLabel}>{t('contact.form.email')}</label>
                </div>
              </div>
              <div className="relative">
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={4}
                  disabled={status === 'loading'} className={`${field} resize-none`} placeholder={t('contact.form.messagePlaceholder')} />
                <label htmlFor="message" className={floatLabel}>{t('contact.form.message')}</label>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="group flex w-full items-center justify-between rounded-full bg-ink py-3 pl-8 pr-3 font-medium text-paper transition-colors hover:bg-signal hover:text-ink disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'loading' ? (es ? 'Enviando...' : 'Sending...') : t('contact.form.submit')}
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-signal text-ink transition-transform duration-500 group-hover:translate-x-1 group-hover:bg-ink group-hover:text-signal">
                  {status === 'loading' ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-4 w-4" />}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
