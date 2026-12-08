interface FooterProps {
  name: string
  location: string
}

export function Footer({ name, location }: FooterProps) {
  return (
    <footer className="no-print border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between md:px-10">
        <p>
          © {new Date().getFullYear()} {name}. Designed and built in {location}.
        </p>
        <a href="#top" className="transition-colors duration-300 hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
