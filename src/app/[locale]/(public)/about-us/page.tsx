import type {Metadata} from "next";
import {getTranslations} from "next-intl/server";
import Link from "@/components/common/Link";
import {generateMetadataForPage} from "@/utils/helper";
import ClientMap from "./ClientMap";
import ContactChannels from "@/components/common/contact/ContactChannels";
import CardIcon from "./cardIcons";
import ArchiveFigure from "./ArchiveFigure";
import ScrollReveal from "./ScrollReveal";
import {CLIENT_LOCATIONS} from "./mapData";
import styles from "./AboutUs.module.css";

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
    const {locale} = await params;
    const t = await getTranslations({locale, namespace: "about.meta"});

    return generateMetadataForPage(
        "/about-us",
        {
            title: t("title"),
            description: t("description"),
            image: "/image/about-us/hero-harbor.jpg",
        },
        locale,
    );
}

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export default async function AboutUsPage({params}: Props) {
    const {locale} = await params;
    const t = await getTranslations({locale, namespace: "about"});

    const mapLocations = CLIENT_LOCATIONS.map((location) => ({
        ...location,
        name: t(`clients.locations.${location.key}.name`),
        country: t(`clients.locations.${location.key}.country`),
    }));

    const mapLabels = {
        hub: t("clients.hub"),
        ariaWorld: t("clients.ariaWorld"),
        ariaShow: t.raw("clients.ariaShow") as string,
        legendClient: t("clients.legendClient"),
        legendRoute: t("clients.legendRoute"),
        legendIllustrative: t("clients.legendIllustrative"),
        footnote: t("clients.footnote"),
    };

    return (
        <div className={styles.page}>
            {/* ============ HERO ============ */}
            <section className={styles.hero}>
                <div className={`${styles.container} ${styles.heroInner}`}>
                    <p className={`${styles.eyebrow} ${styles.reveal} ${styles.d1}`}>{t("hero.eyebrow")}</p>
                    <h1 className={`${styles.reveal} ${styles.d2}`}>{t.rich("hero.title", {em})}</h1>

                    <div className={styles.heroBody}>
                        <div className={styles.heroBodyMain}>
                            <p className={`${styles.heroLead} ${styles.reveal} ${styles.d3}`}>{t("hero.lead")}</p>
                            <div className={`${styles.actions} ${styles.reveal} ${styles.d4}`}>
                                <a className={`${styles.btn} ${styles.btnPrimary}`} href="#contact">
                                    {t("hero.ctaPrimary")}
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                         strokeWidth="1.8">
                                        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </a>
                                <a className={`${styles.btn} ${styles.btnGhost}`} href="#process">
                                    {t("hero.ctaSecondary")}
                                </a>
                            </div>
                        </div>
                        <p className={`${styles.heroSub} ${styles.reveal} ${styles.d3}`}>
                            {t("hero.leadSecondary")}
                        </p>
                    </div>
                </div>

            </section>

            {/* ============ 01 — WHAT WE DO ============ */}
            <section className={`${styles.section} ${styles.sectionNavy}`} id="partner">
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <div>
                            <p className={`${styles.eyebrow} ${styles.reveal}`} data-reveal>
                                {t("partner.eyebrow")}
                            </p>
                            <h2 className={`${styles.sectionTitle} ${styles.reveal}`} data-reveal data-delay="1">
                                {t.rich("partner.title", {em})}
                            </h2>
                        </div>
                        <div className={`${styles.side} ${styles.reveal}`} data-reveal data-delay="2">
                            <p>{t("partner.lead1")}</p>
                            <p>{t("partner.lead2")}</p>
                        </div>
                    </div>

                    <div className={styles.capGrid}>
                        <div className={`${styles.card} ${styles.reveal}`} data-reveal>
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="supplier"/>
                </span>
                            </div>
                            <h3>{t("partner.features.supplier.title")}</h3>
                            <p>{t("partner.features.supplier.desc")}</p>
                        </div>

                        <div className={`${styles.card} ${styles.reveal}`} data-reveal data-delay="1">
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="production"/>
                </span>
                            </div>
                            <h3>{t("partner.features.production.title")}</h3>
                            <p>{t("partner.features.production.desc")}</p>
                        </div>

                        <div className={`${styles.card} ${styles.reveal}`} data-reveal data-delay="2">
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="shipment"/>
                </span>
                            </div>
                            <h3>{t("partner.features.shipment.title")}</h3>
                            <p>{t("partner.features.shipment.desc")}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ 02 — WHAT WE SOURCE ============ */}
            <section className={styles.section} id="sourcing">
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <div>
                            <p className={`${styles.eyebrow} ${styles.reveal}`} data-reveal>
                                {t("sourcing.eyebrow")}
                            </p>
                            <h2 className={`${styles.sectionTitle} ${styles.reveal}`} data-reveal data-delay="1">
                                {t.rich("sourcing.title", {em})}
                            </h2>
                        </div>
                        <div className={`${styles.side} ${styles.reveal}`} data-reveal data-delay="2">
                            <p>{t("sourcing.side")}</p>
                        </div>
                    </div>

                    <div className={styles.sourceGrid}>
                        <div className={`${styles.card} ${styles.reveal}`} data-reveal>
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="furniture"/>
                </span>
                            </div>
                            <h3>{t("sourcing.cards.furniture.title")}</h3>
                            <p>{t("sourcing.cards.furniture.desc")}</p>
                        </div>

                        <div className={`${styles.card} ${styles.reveal}`} data-reveal data-delay="1">
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="construction"/>
                </span>
                            </div>
                            <h3>{t("sourcing.cards.construction.title")}</h3>
                            <p>{t("sourcing.cards.construction.desc")}</p>
                        </div>

                        <div className={`${styles.card} ${styles.reveal}`} data-reveal data-delay="2">
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="led"/>
                </span>
                            </div>
                            <h3>{t("sourcing.cards.led.title")}</h3>
                            <p>{t("sourcing.cards.led.desc")}</p>
                        </div>

                        <div className={`${styles.card} ${styles.reveal}`} data-reveal data-delay="2">
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="casino"/>
                </span>
                            </div>
                            <h3>{t("sourcing.cards.casino.title")}</h3>
                            <p>{t("sourcing.cards.casino.desc")}</p>
                        </div>

                        <div className={`${styles.card} ${styles.reveal}`} data-reveal data-delay="3">
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="robotics"/>
                </span>
                            </div>
                            <h3>{t("sourcing.cards.robotics.title")}</h3>
                            <p>{t("sourcing.cards.robotics.desc")}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ 03 — HOW WE WORK ============ */}
            <section className={`${styles.section} ${styles.sectionPanel}`} id="process">
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <div>
                            <p className={`${styles.eyebrow} ${styles.reveal}`} data-reveal>
                                {t("process.eyebrow")}
                            </p>
                            <h2 className={`${styles.sectionTitle} ${styles.reveal}`} data-reveal data-delay="1">
                                {t.rich("process.title", {em})}
                            </h2>
                        </div>
                        <div className={`${styles.side} ${styles.reveal}`} data-reveal data-delay="2">
                            <p>{t("process.side")}</p>
                        </div>
                    </div>

                    <div className={styles.stepGrid}>
                        <div className={`${styles.card} ${styles.reveal}`} data-reveal>
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="understand"/>
                </span>
                            </div>
                            <h3>{t("process.steps.understand.title")}</h3>
                            <ul className={styles.cardList}>
                                <li>{t("process.steps.understand.items.0")}</li>
                                <li>{t("process.steps.understand.items.1")}</li>
                            </ul>
                        </div>

                        <div className={`${styles.card} ${styles.reveal}`} data-reveal data-delay="1">
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="source"/>
                </span>
                            </div>
                            <h3>{t("process.steps.source.title")}</h3>
                            <ul className={styles.cardList}>
                                <li>{t("process.steps.source.items.0")}</li>
                                <li>{t("process.steps.source.items.1")}</li>
                            </ul>
                        </div>

                        <div className={`${styles.card} ${styles.reveal}`} data-reveal data-delay="2">
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="verify"/>
                </span>
                            </div>
                            <h3>{t("process.steps.verify.title")}</h3>
                            <ul className={styles.cardList}>
                                <li>{t("process.steps.verify.items.0")}</li>
                                <li>{t("process.steps.verify.items.1")}</li>
                            </ul>
                        </div>

                        <div className={`${styles.card} ${styles.reveal}`} data-reveal data-delay="3">
                            <div className={styles.cardTop}>
                                <span className={styles.cardIcon}>
                  <CardIcon name="deliver"/>
                </span>
                            </div>
                            <h3>{t("process.steps.deliver.title")}</h3>
                            <ul className={styles.cardList}>
                                <li>{t("process.steps.deliver.items.0")}</li>
                                <li>{t("process.steps.deliver.items.1")}</li>
                            </ul>
                        </div>
                    </div>

                    <p className={`${styles.processNote} ${styles.reveal}`} data-reveal>
                        <svg viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="9"/>
                            <path d="M12 11v5M12 8h.01" strokeLinecap="round"/>
                        </svg>
                        {t("process.note")}
                    </p>
                </div>
            </section>

            {/* ============ 04 — OUR STORY ============ */}
            <section className={styles.section} id="story">
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <div>
                            <p className={`${styles.eyebrow} ${styles.reveal}`} data-reveal>
                                {t("story.eyebrow")}
                            </p>
                            <h2 className={`${styles.sectionTitle} ${styles.reveal}`} data-reveal data-delay="1">
                                {t.rich("story.title", {em})}
                            </h2>
                        </div>
                        <div className={`${styles.side} ${styles.reveal}`} data-reveal data-delay="2">
                            <p>{t("story.lede")}</p>
                        </div>
                    </div>

                    <figure className={`${styles.quoteBlock} ${styles.reveal}`} data-reveal>
                        <blockquote>{t.rich("story.quote", {em})}</blockquote>
                        <figcaption className={styles.founder}>
                            <span className={styles.founderDot} aria-hidden="true"/>
                            <b>{t("story.founderName")}</b>
                            <span>{t("story.founderRole")}</span>
                        </figcaption>
                    </figure>

                    <div className={styles.timeline}>
                        <div className={`${styles.milestone} ${styles.reveal}`} data-reveal>
                            <span className={styles.year}>{t("story.milestones.m1971.year")}</span>
                            <h4>{t("story.milestones.m1971.title")}</h4>
                            <p>{t("story.milestones.m1971.desc")}</p>
                        </div>
                        <div className={`${styles.milestone} ${styles.reveal}`} data-reveal data-delay="1">
                            <span className={styles.year}>{t("story.milestones.m2011.year")}</span>
                            <h4>{t("story.milestones.m2011.title")}</h4>
                            <p>{t("story.milestones.m2011.desc")}</p>
                        </div>
                        <div className={`${styles.milestone} ${styles.reveal}`} data-reveal data-delay="2">
                            <span className={styles.year}>{t("story.milestones.m2022.year")}</span>
                            <h4>{t("story.milestones.m2022.title")}</h4>
                            <p>{t("story.milestones.m2022.desc")}</p>
                        </div>
                        <div className={`${styles.milestone} ${styles.reveal}`} data-reveal data-delay="3">
                            <span className={styles.year}>{t("story.milestones.m2025.year")}</span>
                            <h4>{t("story.milestones.m2025.title")}</h4>
                            <p>{t("story.milestones.m2025.desc")}</p>
                        </div>
                    </div>

                    <figure className={`${styles.archive} ${styles.reveal}`} data-reveal>
                        <ArchiveFigure
                            src="/image/about-us/founder-press-1970s.jpg"
                            alt={t("story.archive.caption")}
                        />
                        <figcaption className={styles.archiveBody}>
                            <p className={styles.eyebrow}>{t("story.archive.eyebrow")}</p>
                            <h3>{t("story.archive.title")}</h3>
                            <p className={styles.archiveDesc}>{t("story.archive.desc")}</p>
                            <span className={styles.archiveCaption}>{t("story.archive.caption")}</span>
                        </figcaption>
                    </figure>
                </div>
            </section>

            {/* ============ 05 — CLIENT MARKETS ============ */}
            <section className={`${styles.section} ${styles.sectionSky}`} id="clients">
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <div>
                            <p className={`${styles.eyebrow} ${styles.reveal}`} data-reveal>
                                {t("clients.eyebrow")}
                            </p>
                            <h2 className={`${styles.sectionTitle} ${styles.reveal}`} data-reveal data-delay="1">
                                {t.rich("clients.title", {em})}
                            </h2>
                        </div>
                        <div className={`${styles.side} ${styles.reveal}`} data-reveal data-delay="2">
                            <p>{t("clients.lede")}</p>
                        </div>
                    </div>

                    <ClientMap locations={mapLocations} labels={mapLabels}/>
                </div>
            </section>

            {/* ============ 06 — CONTACT ============ */}
            <section className={`${styles.section} ${styles.contactSection}`} id="contact">
                <div className={styles.container}>
                    <div className={`${styles.contactPanel} ${styles.reveal}`} data-reveal>
                        <div className={styles.contactCopy}>
                            <p className={styles.eyebrow}>{t("contact.eyebrow")}</p>
                            <h2>{t.rich("contact.title", {em})}</h2>
                            <p className={styles.lede}>{t("contact.lede")}</p>
                            <div className={styles.contactActions}>
                                <Link className={`${styles.btn} ${styles.btnPrimary}`} href="/rfq/contact">
                                    {t("contact.cta")}
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                         strokeWidth="1.8">
                                        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </Link>
                                <span className={styles.contactNote}>{t("contact.ctaNote")}</span>
                            </div>
                        </div>

                        <ContactChannels
                            labels={{
                                email: t("contact.emailLabel"),
                                whatsapp: t("contact.whatsappLabel"),
                                phone: t("contact.phoneLabel"),
                            }}
                        />
                    </div>
                </div>
            </section>

            <ScrollReveal/>
        </div>
    );
}
