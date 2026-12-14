import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: {
    absolute: "Isaac Kim — Thought Projects Life",
  },
  description: "Isaac Kim — Thought, Projects, Life.",
};

export default function FrontPage() {
  return (
    <>
      {/* Centered hero diagram */}
      <section className="hero-section" aria-label="Featured diagram">
        <figure className="hero-media">
          <Image
            src="/media/hegelsspiral.png"
            alt="Hegel's spiral geometric diagram"
            width={1024}
            height={647}
            priority
            sizes="(max-width: 768px) 92vw, 640px"
          />
        </figure>
      </section>

      <hr className="rule" />

      {/* Two-column editorial quotes */}
      <section className="essay-grid" aria-label="Editorial notes">
        <article className="essay-col">
          <p>
            AUFKLÄRUNG ist der Ausgang des Menschen aus seiner selbstverschuldeten
            Unmündigkeit. Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne
            Leitung eines anderen zu bedienen. Selbstverschuldet ist diese Unmündigkeit,
            wenn die Ursache derselben nicht am Mangel des Verstandes, sondern der
            Entschließung und des Mutes liegt, sich seiner ohne Leitung eines andern zu
            bedienen. Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen!
            ist also der Wahlspruch der Aufklärung. -- I K
          </p>
          <p className="para-gap">
            All writers, not ours alone but foreigners also, who have sought to represent
            Absolute Beauty, were unequal to the task, for it is an infinitely difficult
            one. … There is in the world only one figure of absolute beauty: Christ. That
            infinitely lovely figure is, as a matter of course, an infinite marvel. -- F D
          </p>
        </article>

        <article className="essay-col">
          <p>
            <em>
              The true meaning of what goes on now will only emerge post factum. Hegel
              here agrees with his great opponent Kierkegaard who pithily summed up the
              existential condition of humanity: “Life can only be understood backwards,
              but it must be lived forwards.” -- S Ž
            </em>
          </p>
          <p className="para-gap">
            The gatekeeper has to bend way down to him, for the great difference has
            changed things to the disadvantage of the man. “What do you still want to
            know, then?” asks the gatekeeper. “You are insatiable.” “Everyone strives
            after the law,” says the man, “so how is that in these many years no one
            except me has requested entry?” The gatekeeper sees that the man is already
            dying and, in order to reach his diminishing sense of hearing, he shouts at
            him, “Here no one else can gain entry, since this entrance was assigned only
            to you. I’m going now to close it. -- F K
          </p>
        </article>
      </section>
    </>
  );
}
