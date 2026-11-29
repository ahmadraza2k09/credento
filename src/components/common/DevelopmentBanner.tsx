import { ExternalLink, Wrench } from "lucide-react"

interface DevelopmentBannerProps {
  variant?: "footer" | "card"
}

const DEVELOPER_URL = "https://link.me/ahmad.raza"

/**
 * Displays a footer notice stating that Credento is in the development stage,
 * along with a direct link to the developer's profile.
 */
export function DevelopmentBanner({
  variant = "footer",
}: DevelopmentBannerProps) {
  const content = (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#242b29]">
      <div className="flex flex-wrap items-center gap-2 leading-relaxed">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#173a35] text-[#f7f5ef] text-[11px] font-semibold shrink-0">
          <Wrench className="w-3 h-3 text-[#e69273]" aria-hidden="true" />
          <span>Development Stage</span>
        </span>
        <span className="text-[#242b29]">
          This platform is currently under development. Get to know more about
          the developer here:
        </span>
      </div>

      <a
        href={DEVELOPER_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-semibold text-[#9f5138] hover:text-[#173a35] underline underline-offset-2 transition-colors shrink-0 break-all"
      >
        <span>{DEVELOPER_URL}</span>
        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  )

  if (variant === "card") {
    return (
      <div
        role="status"
        className="w-full rounded-2xl bg-[#faf0eb] border border-[#e8cdc2] px-4 py-3 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
      >
        {content}
      </div>
    )
  }

  return (
    <div
      role="status"
      className="w-full bg-[#faf0eb] border-t border-[#e8cdc2]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2.5">{content}</div>
    </div>
  )
}
