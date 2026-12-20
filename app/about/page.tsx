import Link from 'next/link'
import { pageMetadata } from '@/lib/metadata'
import { sectionLabel } from '@/lib/styles'

export const metadata = pageMetadata({
  title: 'About | Pragmtk',
  description: 'Pragmtk Limited is a software company based in Wellington, New Zealand. It builds focused, pragmatic' +
    ' software products that are simple to use and honest about what they do with your data.',
  path: '/about',
})

const EMAIL = 'hello@pragmtk.com'

const inlineLink = 'font-sans text-[length:inherit] tracking-normal text-inherit underline underline-offset-4 hover:text-accent'

const details: { label: string; value: React.ReactNode }[] = [
  { label: 'Legal name', value: 'Pragmtk Limited' },
  { label: 'Based in', value: 'Wellington, New Zealand' },
  { label: 'Founder', value: 'Kyle Beattie' },
  {
    label: 'Products',
    value: (
      <Link href="/products" className={inlineLink}>
        budj
      </Link>
    ),
  },
  {
    label: 'Contact',
    value: (
      <a href={`mailto:${EMAIL}`} className={inlineLink}>
        {EMAIL}
      </a>
    ),
  },
]

const section = 'mt-24 mb-0 grid gap-10 border-t border-border pt-12 md:grid-cols-[1fr_2fr] md:gap-16'

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col py-16">
      <h1 className="mb-16 max-w-[700px] font-mono text-[length:clamp(28px,5vw,52px)] leading-[1.1] font-normal text-fg">About</h1>

      <div className="border-t border-border pt-12">
        <p className="mb-0 max-w-[760px] text-[length:clamp(24px,3.4vw,36px)] leading-[1.25] font-light text-fg">
          Pragmtk Limited is a software company based in Wellington, New Zealand. It builds focused, pragmatic software products for humans.
        </p>
      </div>

      <section className={section}>
        <h2 className={sectionLabel}>The company</h2>
        <div className="text-[16px] leading-[1.7]">
          <p className="mb-0">
            Pragmtk was set up to design, build and run its own software products, starting with <Link href="https://budj.nz" target="_blank" rel="noopener" className="text-fg underline decoration-border decoration-1 underline-offset-[10px] hover:text-accent hover:decoration-accent">budj</Link>, an iPhone app for automating payments between New Zealand bank accounts.
          </p>
        </div>
      </section>

      {/*<section className={section}>*/}
      {/*  <h2 className={sectionLabel}>At a glance</h2>*/}
      {/*  <dl className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">*/}
      {/*    {details.map(({ label, value }) => (*/}
      {/*      <div key={label} className="bg-bg px-6 py-5 last:sm:col-span-2">*/}
      {/*        <dt className="mb-2 font-mono text-[11px] tracking-[0.12em] text-fg-dim uppercase">{label}</dt>*/}
      {/*        <dd className="text-[16px] text-fg">{value}</dd>*/}
      {/*      </div>*/}
      {/*    ))}*/}
      {/*  </dl>*/}
      {/*</section>*/}

      <section className={section}>
        <h2 className={sectionLabel}>Background</h2>
        <p className="mb-0 text-[16px] leading-[1.7]">
          Pragmtk&apos;s products are built on close to twenty years of software engineering, with a focus on user
          experience: software that&apos;s easy to pick up, hard to get wrong, and doesn&apos;t ask for more of your
          attention than the job needs.
        </p>
      </section>

      <section id="contact" className={`${section} scroll-mt-8`}>
        <h2 className={sectionLabel}>Contact</h2>
        <div>
          <a
            href={`mailto:${EMAIL}`}
            className="font-sans text-[length:clamp(28px,5vw,48px)] leading-[1.1] font-light tracking-normal text-fg underline decoration-border decoration-1 underline-offset-[10px] hover:text-accent hover:decoration-accent"
          >
            {EMAIL}
          </a>
          <p className="mt-6 mb-0 font-mono text-[12px] text-fg-dim">Pragmtk Ltd - Wellington, New Zealand</p>
        </div>
      </section>
    </main>
  )
}
