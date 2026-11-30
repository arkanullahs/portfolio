import { site } from "@/config/site";
import { SectionHeading } from "@/components/section-heading";

export function Strengths() {

    return (
        <section className="snap-major section-x relative py-16 sm:py-24">
            <div className="container-x">
                <SectionHeading title="How I work" />

                <dl className="mt-10 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
                    {site.strengths.map((s) => (
                        <div
                            key={s.title}
                            className="border-t py-6"
                            style={{ borderColor: "var(--glass-border)" }}
                        >
                            <dt
                                className="text-base font-semibold tracking-tight"
                                style={{ color: "var(--color-1)" }}
                            >
                                {s.title}
                            </dt>
                            <dd
                                className="mt-2 max-w-prose text-sm leading-relaxed"
                                style={{ color: "var(--text-muted)" }}
                            >
                                {s.body}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
