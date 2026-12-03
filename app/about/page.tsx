import {
  CONTACT_EMAIL,
  FACEBOOK_IRIT_URL,
  FACEBOOK_NACHI_URL,
  INSTAGRAM_URL,
  NEXT_TRIP_LABEL,
  NEXT_TRIP_URL,
} from "@/lib/site";

export const metadata = {
  title: "עלינו",
  description: "אנחנו משפחת לידר. מי אנחנו ולמה אנחנו כותבים את הבלוג הזה.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-12 sm:py-16 prose-stronger">
      <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
        אנחנו משפחת לידר
      </h1>
      <p className="text-lg text-ink-soft leading-relaxed mb-4">
        אירית, נחי, היילי ודניאל. אנחנו אוהבים לטייל, לגלות מקומות חדשים — קרובים ורחוקים —
        ולעזור לעוד משפחות לגלות עולם. הבלוג הזה הוא דרך לארגן את כל מה שלמדנו
        ולשתף אותו עם משפחות אחרות שמתכננות טיולים.
      </p>
      <p className="text-lg text-ink-soft leading-relaxed">
        אנחנו לא בלוג שיווקי — מה שאנחנו ממליצים זה מה שעשינו, ומה שלא אהבנו —
        אנחנו אומרים. נתראה בדרכים.
      </p>

      <h2 className="font-display text-2xl font-bold mt-10 mb-3">דברו איתנו</h2>
      <p className="text-lg text-ink-soft leading-relaxed mb-4">
        מתכננים טיול ויש לכם שאלה? כתבו לנו ל־
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent underline underline-offset-4">
          <bdi dir="ltr">{CONTACT_EMAIL}</bdi>
        </a>
        , או מצאו אותנו ב
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">אינסטגרם</a>
        {" "}ובפייסבוק —{" "}
        <a href={FACEBOOK_IRIT_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">אירית</a>
        {" "}ו
        <a href={FACEBOOK_NACHI_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">נחי</a>.
      </p>
      <p className="text-lg text-ink-soft leading-relaxed">
        ואם בא לכם להציץ במה שאנחנו מתכננים עכשיו:{" "}
        <a href={NEXT_TRIP_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
          {NEXT_TRIP_LABEL}
        </a>
        .
      </p>
    </div>
  );
}
