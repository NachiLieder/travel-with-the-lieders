import Link from "next/link";
import { Mail } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { getCountriesByRegion } from "@/lib/countries";
import {
  CONTACT_EMAIL,
  FACEBOOK_IRIT_URL,
  FACEBOOK_NACHI_URL,
  INSTAGRAM_URL,
  NEXT_TRIP_LABEL,
  NEXT_TRIP_URL,
} from "@/lib/site";

/**
 * Footer: opaque cream band (it sits over the photo backdrop on inner pages,
 * and small text needs a solid surface), tracked link columns, a script
 * sign-off.
 */
export function SiteFooter() {
  const regions = getCountriesByRegion();
  const col = "text-[11px] tracking-[0.14em] text-ink-muted mb-4";
  const link =
    "block py-1.5 text-[13px] tracking-[0.04em] text-ink-soft hover:text-accent transition-colors duration-100";

  return (
    <footer className="mt-20 paper-panel border-t border-hair">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-10">
        <p
          dir="ltr"
          className="text-center text-script leading-none text-5xl md:text-6xl mb-12"
          style={{ fontFamily: "var(--font-script)" }}
        >
          Lieders
        </p>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className={col}>עלינו</h3>
            <p className="text-[13px] leading-6 text-ink-soft font-light max-w-xs">
              בלוג טיולים אמיתי של משפחת לידר: אירית, נחי, היילי ודניאל.
              אוהבים לטייל, לגלות מקומות חדשים ולעזור למשפחות לגלות עולם.
            </p>
          </div>

          <div>
            <h3 className={col}>מפת אתר</h3>
            <ul>
              <li><Link href="/trips" className={link}>כל הטיולים</Link></li>
              <li><Link href="/countries" className={link}>יעדים</Link></li>
              <li><Link href="/tips" className={link}>טיפים לטיול עם ילדים</Link></li>
              <li><Link href="/about" className={link}>קצת עלינו</Link></li>
            </ul>
          </div>

          <div>
            <h3 className={col}>יעדים</h3>
            {regions.map((r) => (
              <div key={r.id} className="mb-3">
                <p className="text-[12px] text-ink-muted">{r.heName}</p>
                <ul>
                  {r.countries.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/countries/${c.slug}`} className={link}>
                        {c.heName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className={col}>עקבו אחרינו</h3>
            <ul>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={`${link} flex items-center gap-2`}>
                  <InstagramIcon className="w-4 h-4" /> אינסטגרם
                </a>
              </li>
              <li>
                <a href={FACEBOOK_IRIT_URL} target="_blank" rel="noopener noreferrer" className={`${link} flex items-center gap-2`}>
                  <FacebookIcon className="w-4 h-4" /> אירית בפייסבוק
                </a>
              </li>
              <li>
                <a href={FACEBOOK_NACHI_URL} target="_blank" rel="noopener noreferrer" className={`${link} flex items-center gap-2`}>
                  <FacebookIcon className="w-4 h-4" /> נחי בפייסבוק
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={`${link} flex items-center gap-2`}>
                  <Mail className="w-4 h-4" aria-hidden /> <bdi dir="ltr">{CONTACT_EMAIL}</bdi>
                </a>
              </li>
            </ul>
            <a
              href={NEXT_TRIP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-[13px] text-accent hover:underline underline-offset-4"
            >
              {NEXT_TRIP_LABEL} ←
            </a>
          </div>
        </div>

        <p className="mt-12 pt-6 border-t border-hair text-center text-[11px] tracking-[0.12em] text-ink-muted">
          © {new Date().getFullYear()} Travel with the Lieders · כל הזכויות שמורות
        </p>
      </div>
    </footer>
  );
}
