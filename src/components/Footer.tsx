import { footerLinks, footerMeta, tagline } from '../content/site'
import Wordmark from './Wordmark'

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="wrap py-16">
        <div className="flex flex-wrap justify-between gap-x-12 gap-y-8">
          <div className="basis-[min(100%,420px)] grow">
            <Wordmark />
            <p className="mt-5 max-w-[32rem] text-base text-mist">{tagline}</p>
          </div>
          <nav aria-label="Footer" className="flex basis-[min(100%,240px)] flex-col items-start">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center text-base font-medium text-white transition-colors duration-150 hover:text-lime"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-rule pt-6 font-mono text-sm text-mist">
          <p>{footerMeta.copyright}</p>
          <p>{footerMeta.location}</p>
        </div>
      </div>
    </footer>
  )
}
