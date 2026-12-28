/** Navy call-to-action band used at the foot of a section. Pass the buttons as children. */
export default function CtaBanner({ title, text, className = 'mt-6', children }) {
  return (
    <div
      data-reveal
      className={`flex w-full flex-col items-start justify-between gap-5 rounded-2xl bg-navy-900 p-6 text-navy-100 sm:p-8 lg:flex-row lg:items-center ${className}`}
    >
      <div>
        <p className="t-h3 text-white">{title}</p>
        <p className="mt-1 text-sm">{text}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">{children}</div>
    </div>
  )
}
