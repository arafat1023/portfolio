import { CSSProperties, FC, Fragment, useEffect, useRef, useState } from "react";

import {
    alsoBuilding,
    caseFiles,
    CaseFile,
    clouds,
    EMAIL,
    GITHUB_URL,
    infraStats,
    LINKEDIN_URL,
    openSource,
    ownProjects,
    pipeline,
    skills,
    timeline,
} from "./content/caseFiles";

import "./case-files.css";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

// index.html sets html.motion before first paint, only when the visitor allows motion
// and the browser has IntersectionObserver. Every animation keys off that class.
const motionOn = (): boolean => document.documentElement.classList.contains("motion");

const vars = (v: Record<string, string | number>): CSSProperties => v as CSSProperties;

const formatDhakaTime = (): string => {
    try {
        const t = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Dhaka",
            hour: "2-digit",
            minute: "2-digit",
        }).format(new Date());
        return `${t} (UTC+6)`;
    } catch {
        return "UTC+6";
    }
};

const useDhakaTime = (): string => {
    const [time, setTime] = useState(formatDhakaTime);
    useEffect(() => {
        const id = setInterval(() => setTime(formatDhakaTime()), 30000);
        return () => clearInterval(id);
    }, []);
    return time;
};

// ---------- motion hooks ----------

// Reveal anything marked data-reveal once it scrolls into view.
const useReveal = () => {
    useEffect(() => {
        if (!motionOn()) return;
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("in");
                        io.unobserve(e.target);
                    }
                }),
            { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
        );
        document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);
};

// A soft spotlight that follows the cursor on .spot cards (fine pointers only).
const useSpotlight = () => {
    useEffect(() => {
        if (!motionOn() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const move = (e: PointerEvent) => {
            const card = (e.target as Element | null)?.closest?.(".spot") as HTMLElement | null;
            if (!card) return;
            const r = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${e.clientX - r.left}px`);
            card.style.setProperty("--my", `${e.clientY - r.top}px`);
        };
        document.addEventListener("pointermove", move, { passive: true });
        return () => document.removeEventListener("pointermove", move);
    }, []);
};

const SECTIONS = ["work", "infra", "own", "about", "contact"];

const useActiveSection = (): string => {
    const [active, setActive] = useState("");
    useEffect(() => {
        if (!("IntersectionObserver" in window)) return;
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(e.target.id);
                }),
            { rootMargin: "-45% 0px -50% 0px" },
        );
        SECTIONS.forEach((id) => {
            const el = document.getElementById(id);
            if (el) io.observe(el);
        });
        return () => io.disconnect();
    }, []);
    return active;
};

const ScrollProgress: FC = () => {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        let raf = 0;
        const update = () => {
            raf = 0;
            const h = document.documentElement;
            const max = h.scrollHeight - h.clientHeight;
            ref.current?.style.setProperty("--p", String(max > 0 ? h.scrollTop / max : 0));
        };
        const schedule = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        };
    }, []);
    return <div className="progress" ref={ref} aria-hidden="true" />;
};

// Counts the first number in `text` from `from` (default 0) to its value when scrolled into view.
// Screen readers always get the final text.
const NUM = /\d[\d,]*(\.\d+)?/;
const CountUp: FC<{ text: string; from?: string }> = ({ text, from }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const [shown, setShown] = useState(text);
    useEffect(() => {
        const m = text.match(NUM);
        const el = ref.current;
        if (!m || !el || !motionOn()) return;
        const target = parseFloat(m[0].replace(/,/g, ""));
        const fm = from?.match(NUM);
        const start = fm ? parseFloat(fm[0].replace(/,/g, "")) : 0;
        const commas = m[0].includes(",");
        const render = (n: number) => {
            const r = Math.round(n);
            return text.replace(m[0], commas ? r.toLocaleString("en-US") : String(r));
        };
        setShown(render(start));
        let raf = 0;
        const io = new IntersectionObserver(
            ([e]) => {
                if (!e.isIntersecting) return;
                io.disconnect();
                const t0 = performance.now();
                const dur = 1300;
                const tick = (t: number) => {
                    const p = Math.min(1, (t - t0) / dur);
                    const eased = 1 - Math.pow(1 - p, 3);
                    setShown(render(start + (target - start) * eased));
                    if (p < 1) raf = requestAnimationFrame(tick);
                };
                raf = requestAnimationFrame(tick);
            },
            { threshold: 0.6 },
        );
        io.observe(el);
        return () => {
            io.disconnect();
            cancelAnimationFrame(raf);
        };
    }, [text, from]);
    return (
        <>
            <span ref={ref} aria-hidden="true">
                {shown}
            </span>
            <span className="sr-only">{text}</span>
        </>
    );
};

// ---------- sections ----------

const NAV: [string, string][] = [
    ["work", "Work"],
    ["infra", "Infrastructure"],
    ["own", "Own projects"],
    ["about", "About"],
    ["contact", "Contact"],
];

const Bar: FC = () => {
    const active = useActiveSection();
    return (
        <header className="bar">
            <div className="wrap">
                <a className="mark" href="#top">
                    Arafat <span>Hossain</span>
                </a>
                <nav aria-label="Sections">
                    {NAV.map(([id, label]) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            className={active === id ? "active" : undefined}
                            aria-current={active === id ? "location" : undefined}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
            </div>
            <ScrollProgress />
        </header>
    );
};

const HEADLINE = ["I", "take", "products", "from", "architecture", "to"];

const Hero: FC = () => {
    const time = useDhakaTime();
    const last = `${120 + HEADLINE.length * 70}ms`;
    return (
        <div className="hero">
            <div className="wrap">
                <div>
                    <p className="eyebrow rise" style={vars({ "--d": "0ms" })}>
                        <b>Senior full-stack engineer</b> &nbsp;·&nbsp; 7+ years &nbsp;·&nbsp; Dhaka, open to remote
                        roles
                    </p>
                    <h1>
                        {HEADLINE.map((w, i) => (
                            <Fragment key={w}>
                                <span className="w" style={vars({ "--d": `${120 + i * 70}ms` })}>
                                    {w}
                                </span>{" "}
                            </Fragment>
                        ))}
                        <span className="w" style={vars({ "--d": last })}>
                            <em>production</em>.
                        </span>
                    </h1>
                    <p className="lede rise" style={vars({ "--d": "700ms" })}>
                        Node.js, TypeScript, React and Vue on the front, Python (Flask) and Node on the back, PostgreSQL
                        and MongoDB underneath, shipped through CI/CD to Azure, AWS and DigitalOcean. I've led a
                        clinical MRI platform, an inventory SaaS's move to Node 24 and strict TypeScript, and built the
                        APIs behind an LLM chat product serving 50,000 users.
                    </p>
                    <div className="actions rise" style={vars({ "--d": "820ms" })}>
                        <a className="btn primary" href="#work">
                            Read the case files
                        </a>
                        <a className="btn" href={GITHUB_URL} {...ext}>
                            GitHub ↗
                        </a>
                        <a className="btn" href={LINKEDIN_URL} {...ext}>
                            LinkedIn ↗
                        </a>
                    </div>
                </div>
                <figure className="idcard rise" style={vars({ "--d": "400ms" })}>
                    <img
                        src={`${process.env.PUBLIC_URL}/assets/landing/face.jpg`}
                        alt="Arafat Hossain"
                        width={300}
                        height={300}
                    />
                    <dl>
                        <dt>Now</dt>
                        <dd>Senior SWE, Nerddevs</dd>
                        <dt>Based</dt>
                        <dd>Dhaka, Bangladesh</dd>
                        <dt>Local time</dt>
                        <dd className="live">{time}</dd>
                        <dt>Overlap</dt>
                        <dd>EU day, US mornings</dd>
                    </dl>
                </figure>
            </div>
        </div>
    );
};

const GoLink: FC<{ link?: { href: string; label: string } }> = ({ link }) =>
    link ? (
        <a className="golink" href={link.href} {...ext}>
            {link.label} ↗
        </a>
    ) : null;

const FullCase: FC<{ c: CaseFile; afterCompact: boolean }> = ({ c, afterCompact }) => (
    <article className={`case${afterCompact ? " after-compact" : ""}`} id={c.id} data-reveal>
        <div className="tab">
            <span>{c.code}</span>
            <span>{c.domain}</span>
        </div>
        <div className="file spot">
            <div className="file-main">
                <h3>{c.title}</h3>
                <p className="role">{c.role}</p>
                <p className="sum">{c.summary}</p>
                {c.owned && (
                    <ul className="owned">
                        {c.owned.map((o) => (
                            <li key={o}>{o}</li>
                        ))}
                    </ul>
                )}
            </div>
            <aside className="file-side" aria-label={`${c.title} readout`}>
                {c.readouts && (
                    <dl className="readout">
                        {c.readouts.map((r) => (
                            <div key={r.label}>
                                <dt>{r.label}</dt>
                                <dd>
                                    {r.from && <span className="from">{r.from}</span>}{" "}
                                    <CountUp text={r.value} from={r.from} />
                                </dd>
                            </div>
                        ))}
                    </dl>
                )}
                {c.ledger && (
                    <table className="ledger" data-reveal>
                        <tbody>
                            {c.ledger.map((row, i) => (
                                <tr key={row.label} style={vars({ "--i": i })}>
                                    <td>{row.label}</td>
                                    <td>
                                        {row.old && (
                                            <>
                                                <span className="old">{row.old}</span> →{" "}
                                            </>
                                        )}
                                        <span className="new">{row.next}</span>
                                        {row.note && ` ${row.note}`}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                {c.status && <span className="status">{c.status}</span>}
                {c.stack && (
                    <p className="stack">
                        <b>Stack</b>
                        {c.stack}
                    </p>
                )}
                <GoLink link={c.link} />
            </aside>
        </div>
    </article>
);

const CompactCase: FC<{ c: CaseFile; i: number }> = ({ c, i }) => (
    <article id={c.id} data-reveal style={vars({ "--d": `${i * 90}ms` })}>
        <span className="meta">
            {c.code} · {c.domain} · {c.years.replace("now", "present")}
        </span>
        <h4>{c.title}</h4>
        <p>{c.summary}</p>
        {c.figure && <span className="figure">{c.figure}</span>}
        <GoLink link={c.link} />
    </article>
);

// Consecutive compact files share one grid row; full files stand alone.
const groupCases = (files: CaseFile[]): CaseFile[][] =>
    files.reduce<CaseFile[][]>((groups, f) => {
        const last = groups[groups.length - 1];
        if (f.compact && last && last[0].compact) last.push(f);
        else groups.push([f]);
        return groups;
    }, []);

const Work: FC = () => {
    const groups = groupCases(caseFiles);
    return (
        <section id="work">
            <div className="wrap">
                <div className="sec-head" data-reveal>
                    <div>
                        <h2>Case files</h2>
                        <p>
                            Production work from Nerddevs and Sheraspace. Each file says what I owned and what changed
                            because of it.
                        </p>
                    </div>
                    <span className="count">{caseFiles.length} files</span>
                </div>

                <div className="index-scroll" data-reveal>
                    <table className="index">
                        <thead>
                            <tr>
                                <th>File</th>
                                <th>Project</th>
                                <th>Domain</th>
                                <th>My role</th>
                                <th>Years</th>
                            </tr>
                        </thead>
                        <tbody>
                            {caseFiles.map((c) => (
                                <tr key={c.id}>
                                    <td>{c.code}</td>
                                    <td>
                                        <a href={`#${c.id}`}>{c.indexTitle ?? c.title}</a>
                                    </td>
                                    <td className="dom">{c.indexDomain}</td>
                                    <td className="dom">{c.indexRole}</td>
                                    <td className="yr">{c.years}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {groups.map((g, i) => {
                    const afterCompact = i > 0 && Boolean(groups[i - 1][0].compact);
                    return g[0].compact ? (
                        <div className={`compact${g.length === 1 ? " single" : ""}`} key={g[0].id}>
                            {g.map((c, j) => (
                                <CompactCase c={c} i={j} key={c.id} />
                            ))}
                        </div>
                    ) : (
                        <FullCase c={g[0]} afterCompact={afterCompact} key={g[0].id} />
                    );
                })}
            </div>
        </section>
    );
};

const Infra: FC = () => (
    <section id="infra">
        <div className="wrap">
            <div className="sec-head" data-reveal>
                <div>
                    <h2>Shipping and running it</h2>
                    <p>
                        I write the pipelines and run the servers, not just the code. This is the path a change takes
                        from my branch to production.
                    </p>
                </div>
                <span className="count">CI/CD · Cloud · Linux</span>
            </div>

            <ol className="pipeline" data-reveal aria-label="Delivery pipeline">
                {pipeline.map((s, i) => (
                    <li key={s.step} style={vars({ "--i": i })}>
                        <span className="node" aria-hidden="true">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3>{s.step}</h3>
                        <p>{s.text}</p>
                        <span className="tools">{s.tools}</span>
                    </li>
                ))}
            </ol>

            <div className="clouds">
                {clouds.map((c, i) => (
                    <article className="cloud spot" key={c.name} data-reveal style={vars({ "--d": `${i * 90}ms` })}>
                        <span className="cloud-note">{c.note}</span>
                        <h3>{c.name}</h3>
                        <ul>
                            {c.items.map((it) => (
                                <li key={it}>{it}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>

            <dl className="infra-stats readout" data-reveal>
                {infraStats.map((s) => (
                    <div key={s.label}>
                        <dt>{s.label}</dt>
                        <dd>
                            <CountUp text={s.value} />
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);

const Own: FC = () => (
    <section id="own">
        <div className="wrap">
            <div className="sec-head" data-reveal>
                <div>
                    <h2>Built on my own</h2>
                    <p>Products I designed, built and run myself, outside client work.</p>
                </div>
                <span className="count">
                    {ownProjects.length} live · {openSource.length} open source
                </span>
            </div>

            <div className="drawer">
                {ownProjects.map((p, i) => (
                    <article className="own spot" key={p.title} data-reveal style={vars({ "--d": `${i * 90}ms` })}>
                        <div className="meta">
                            {p.live && <span className="live">● Live</span>}
                            <span>{p.meta}</span>
                        </div>
                        <h3>{p.title}</h3>
                        {p.paragraphs.map((t) => (
                            <p key={t}>{t}</p>
                        ))}
                        {p.chips && (
                            <ul className="chips">
                                {p.chips.map((c) => (
                                    <li key={c}>{c}</li>
                                ))}
                            </ul>
                        )}
                        <div className="links">
                            {p.links.map((l) => (
                                <a className="golink" href={l.href} {...ext} key={l.href}>
                                    {l.label} ↗
                                </a>
                            ))}
                        </div>
                    </article>
                ))}
            </div>

            <p className="also" data-reveal>
                <b>Also building</b>
                {alsoBuilding}
            </p>

            <div className="small-list">
                {openSource.map((p, i) => (
                    <article key={p.title} data-reveal style={vars({ "--d": `${i * 80}ms` })}>
                        <span className="small-meta">{p.meta}</span>
                        <h4>{p.title}</h4>
                        <p>{p.text}</p>
                        <a className="golink" href={p.href} {...ext}>
                            GitHub ↗
                        </a>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

const About: FC = () => (
    <section id="about">
        <div className="wrap">
            <div className="sec-head" data-reveal>
                <div>
                    <h2>About</h2>
                </div>
            </div>
            <div className="about">
                <div data-reveal>
                    <p>
                        I'm a senior software engineer at Nerddevs in Dhaka, with a B.Sc. in Computer Science and
                        Engineering from BRAC University. Most of my work is taking a product from architecture to
                        production and then keeping it healthy: healthcare, EdTech, commerce and AI.
                    </p>
                    <p>
                        At Nerddevs I work with international clients across time zones. My afternoon and evening cover
                        the European working day, and I take US-morning calls in my late evening.
                    </p>
                    <p>
                        I also teach. In January 2025 I ran 14 sessions on Laravel and Django for university students at
                        RUET under Bangladesh's national EDGE program.
                    </p>
                    <dl className="skills">
                        {skills.map(([k, v]) => (
                            <Fragment key={k}>
                                <dt>{k}</dt>
                                <dd>{v}</dd>
                            </Fragment>
                        ))}
                    </dl>
                </div>
                <ol className="timeline" data-reveal>
                    {timeline.map((t, i) => (
                        <li key={t.when + t.what} style={vars({ "--i": i })}>
                            <div className="when">{t.when}</div>
                            <div className="what">{t.what}</div>
                            <div className="where">{t.where}</div>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    </section>
);

const Contact: FC = () => {
    const [copied, setCopied] = useState(false);
    const selectEmail = () => {
        const el = document.getElementById("email");
        if (!el) return;
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
    };
    const copy = () => {
        if (!navigator.clipboard?.writeText) return selectEmail();
        navigator.clipboard.writeText(EMAIL).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }, selectEmail);
    };
    return (
        <section id="contact" className="contact">
            <div className="wrap" data-reveal>
                <h2>Hiring a senior full-stack engineer?</h2>
                <p>I'm open to remote senior full-stack and backend roles. Email is the fastest way to reach me.</p>
                <div className="email-row">
                    <a className="email" id="email" href={`mailto:${EMAIL}`}>
                        {EMAIL}
                    </a>
                    <button className="btn" type="button" onClick={copy}>
                        {copied ? "Copied ✓" : "Copy"}
                    </button>
                </div>
                <span className="sr-only" aria-live="polite">
                    {copied ? "Email copied" : ""}
                </span>
                <div className="actions">
                    <a className="btn" href={LINKEDIN_URL} {...ext}>
                        LinkedIn ↗
                    </a>
                    <a className="btn" href={GITHUB_URL} {...ext}>
                        GitHub ↗
                    </a>
                </div>
            </div>
        </section>
    );
};

const prefersLight = (): boolean => {
    const t = document.documentElement.getAttribute("data-theme");
    return t ? t === "light" : window.matchMedia("(prefers-color-scheme: light)").matches;
};

const Footer: FC = () => {
    const [light, setLight] = useState(prefersLight);
    const toggle = () => {
        const next = light ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", next);
        try {
            localStorage.setItem("theme", next);
        } catch {
            // Storage unavailable: the choice lasts for this visit only.
        }
        setLight(!light);
    };
    return (
        <footer>
            <div className="wrap">
                <span>Arafat Hossain · Dhaka, Bangladesh</span>
                <button className="theme-toggle" type="button" onClick={toggle}>
                    {light ? "Dark mode" : "Light mode"}
                </button>
            </div>
        </footer>
    );
};

export const App: FC = () => {
    useReveal();
    useSpotlight();
    return (
        <>
            <Bar />
            <main id="top">
                <Hero />
                <Work />
                <Infra />
                <Own />
                <About />
                <Contact />
            </main>
            <Footer />
        </>
    );
};
