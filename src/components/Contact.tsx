import { Mail } from 'lucide-react'
import { contact } from '../content/contact'
import Button from './Button'
import Eyebrow from './Eyebrow'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-purple text-white">
      <div data-reveal className="wrap section-pad">
        <Eyebrow tone="lime">{contact.eyebrow}</Eyebrow>
        <h2 id="contact-heading" className="h2 mt-4 max-w-[20ch]">
          {contact.heading}
        </h2>
        <p className="mt-5 max-w-[40rem] text-xl">{contact.text}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href={`mailto:${contact.email}`}>
            <Mail size={20} strokeWidth={2} aria-hidden="true" />
            {contact.email}
          </Button>
          <Button href={contact.github.href} variant="outline" external>
            {contact.github.label}
          </Button>
        </div>
      </div>
    </section>
  )
}
