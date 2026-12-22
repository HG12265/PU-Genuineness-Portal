import React, { useState as use, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Landmark,
  ArrowRight,
  FileCheck2,
  ShieldCheck,
  Files,
  ScanLine,
  LogOut,
  Plus,
  Trash2,
  Download,
  ChevronRight,
  ArrowLeft,
  Receipt,
  Users,
  Settings2,
  ClipboardCheck,
  KeyRound,
  History,
  Search,
  CheckCircle2,
  FileText,
  Menu,
  X,
  GraduationCap,
  LayoutDashboard,
  RefreshCw,
  Eye,
  EyeOff,
} from "lucide-react";
const money = (n) => "₹" + Number(n).toLocaleString("en-IN"),
  date = (x) =>
    new Date(x).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  fields = {
    name: "Name on certificate",
    register: "Register number",
    college: "College or department",
    programme: "Degree and programme",
    passing: "Month of passing",
    purpose: "Verification purpose",
  };
const api = async (path, data = {}) => {
  let r = await fetch("/api/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  let out = await r.json();
  if (!r.ok) throw Error(out.error);
  return out;
};
const values = (e) => Object.fromEntries(new FormData(e.currentTarget));
function Field({ label, type = "text", ...props }) {
  let [show, toggle] = use(false);
  return (
    <label>
      {label}
      <span className="field">
        <input
          required
          maxLength={type === "password" ? 128 : 80}
          type={show ? "text" : type}
          {...props}
        />
        {type === "password" && (
          <button
            type="button"
            className="icon"
            aria-label="Show or hide password"
            onClick={() => toggle(!show)}
          >
            {show ? <EyeOff /> : <Eye />}
          </button>
        )}
      </span>
    </label>
  );
}
function Brand() {
  return (
    <a className="brand" href="/">
      <img src="/pu-logo.png" alt="Periyar University Logo" className="brand-logo" />
      <span>
        Periyar University<small>GENUINENESS PORTAL</small>
      </span>
    </a>
  );
}
function Campus() {
  return (
    <svg viewBox="0 0 620 390" className="campus" aria-hidden="true">
      <defs>
        <pattern id="win" width="33" height="49" patternUnits="userSpaceOnUse">
          <path
            d="M5 47V17a10 10 0 0 1 20 0v30"
            fill="#133b44"
            stroke="#e4bc78"
            strokeWidth="2"
          />
          <path d="M15 9v37M6 22h18" stroke="#6d9f97" />
        </pattern>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#ffe0a2" />
          <stop offset="1" stopColor="#d69755" />
        </linearGradient>
      </defs>
      {[130, 166, 202, 239].map((r) => (
        <circle
          key={r}
          cx="338"
          cy="206"
          r={r}
          stroke="#aed9c6"
          opacity=".22"
          fill="none"
        />
      ))}
      <circle cx="338" cy="206" r="116" fill="url(#sun)" />
      <path
        fill="#478785"
        d="M0 271L90 198 150 223 216 175 355 259 460 181 509 206 620 140V390H0Z"
      />
      <path
        fill="#256466"
        d="M0 302L116 233 170 247 350 240 465 220 620 179V390H0Z"
      />
      <g stroke="#fbe2b6" fill="none" strokeWidth="2">
        <path d="M103 128q10 -4 16 5q8 -12 17 -10m-10 29q8 -3 13 5q6 -10 14 -9m325 -45q10 -5 17 6q8 -14 19 -11" />
      </g>
      <g fill="#ecce98">
        <path d="M77 217h500v132H77z" />
        <path d="M61 221l33 -24h467l31 24z" fill="#ae6444" />
        <rect x="86" y="234" width="483" height="98" fill="url(#win)" />
        <path d="M70 244h510m-510 49h510" stroke="#fbe5ba" strokeWidth="7" />
        <path d="M262 209V146h128v63" />
        <path d="M259 146a67 67 0 0 1 134 0Z" fill="#af6248" />
        <path
          d="M279 146q0 -54 47 -66q46 12 47 66m-47 -82v84"
          fill="none"
          stroke="#f6cc8b"
          strokeWidth="3"
        />
        <path d="M325 68v-35l31 10 -31 9" />
        <rect x="273" y="150" width="108" height="50" fill="url(#win)" />
        <path d="M242 218h168v128H242z" fill="#103841" />
        {[230, 267, 304, 341, 378, 415].map((x) => (
          <g key={x}>
            <rect x={x} y="222" width="14" height="119" />
            <path
              d={"M" + (x - 4) + " 231h22m-22 101h22"}
              stroke="#ffedc6"
              strokeWidth="6"
            />
          </g>
        ))}
        <path
          d="M205 225l125 -68 124 68z"
          stroke="#ffeac4"
          strokeWidth="5"
          fill="#b76b49"
        />
        <path d="M235 218l95 -50 94 50z" fill="#f2d69f" />
        <circle cx="330" cy="198" r="13" fill="#195259" />
        <path d="M330 188v10l6 3" stroke="white" fill="none" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={219 - i * 10}
            y={340 + i * 8}
            width={222 + i * 20}
            height="6"
          />
        ))}
      </g>
      {[40, 99, 145, 515, 573, 608].map((x, i) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy="306"
            rx={25 + (i % 2) * 10}
            ry={49 + (i % 3) * 16}
            fill={i % 2 ? "#092f39" : "#115052"}
          />
          <path
            d={"M" + x + " 275v90m0 -38l-13 -23m13 9l12 -19"}
            stroke="#639581"
            fill="none"
          />
        </g>
      ))}
      <path
        d="M0 336Q80 317 211 369L0 390M620 329Q544 328 441 370L620 390"
        fill="#082f38"
      />
    </svg>
  );
}
function App() {
  let initial = new URLSearchParams(location.search).get("verify"),
    [page, set] = use(initial ? "Verify" : "Welcome"),
    [data, load] = use({ fees: [], apps: [] }),
    [record, open] = use(null),
    [busy, wait] = use(false),
    [msg, say] = use(""),
    [proof, prove] = use(null),
    [filter, select] = use(""),
    [search, find] = use(""),
    [menu, toggle] = use(false);
  const { u, fees, apps, team, logs } = data,
    student = u?.role === "student",
    admin = u?.role === "admin",
    staff = u?.role === "staff";
  const go = (p) => {
    set(p);
    say("");
    toggle(false);
    select("");
    find("");
    window.scrollTo(0, 0);
  };
  async function run(fn) {
    if (busy) return;
    wait(true);
    say("");
    try {
      await fn();
    } catch (e) {
      say(e.message);
    } finally {
      wait(false);
    }
  }
  async function refresh() {
    let x = await api("home");
    load(x);
    return x;
  }
  async function detail(code) {
    open(await api("detail", { code }));
    go("Application");
  }
  async function verify(serial) {
    prove(null);
    prove(await api("verify", { serial }));
  }
  useEffect(() => {
    run(async () => {
      let x = await refresh();
      if (initial) await verify(initial);
      else if (x.u) go("Overview");
    });
  }, []);
  function act(path, body = {}, next) {
    run(async () => {
      let result = await api(path, {
        ...body,
        code: record?.a.code,
        version: record?.a.version,
      });
      if (path === "logout") {
        location.replace("/");
        return;
      }
      await refresh();
      if (path === "apply") await detail(result.code);
      else if (next) go(next);
      else if (page === "Application") await detail(record.a.code);
      if (["fee", "team", "password", "register"].includes(path) || body.fail)
        say(
          body.fail
            ? "Test payment failed. No money moved. Retry when ready."
            : path === "register"
              ? "Account created. Sign in with your new email and password."
              : "Changes saved.",
        );
    });
  }
  const feedback = (
    <>
      {busy && <div className="progress" />}
      {msg && (
        <div className="toast" role="alert">
          {msg}
          <button className="icon" onClick={() => say("")}>
            <X />
          </button>
        </div>
      )}
    </>
  );
  const scrollTo = (id) => {
    if (page !== "Welcome") {
      go("Welcome");
      setTimeout(
        () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
        60,
      );
    } else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  const header = (
    <div className="site-header">
      <div className="strip">
        <span>Salem - 636 011, Tamil Nadu, India</span>
        <span className="strip-tag">
          ● &nbsp; CERTIFICATE GENUINENESS PORTAL &nbsp; / &nbsp; PREVIEW
        </span>
      </div>
      <header className="uni-banner">
        <a
          className="uni-banner-link"
          href="/"
          aria-label="Periyar University Home"
        >
          <img
            src="/pu-logo.png"
            alt="Periyar University Emblem"
            className="uni-logo"
          />
          <div className="uni-title-block">
            <div className="uni-ta-main">பெரியார் பல்கலைக்கழகம்</div>
            <div className="uni-ta-sub">அரசு பல்கலைக்கழகம், சேலம்.</div>
            <div className="uni-en-main">PERIYAR UNIVERSITY</div>
            <div className="uni-en-naac">State University - NAAC A++ Grade</div>
            <div className="uni-en-addr">
              Salem - 636 011, Tamil Nadu, India.
            </div>
          </div>
          <img
            src="/periyar-sketch.jpg"
            alt="Thanthai Periyar Portrait"
            className="uni-portrait"
          />
        </a>
      </header>
      <nav className="subnav" aria-label="Primary navigation">
        <div className="subnav-inner">
          <div className="subnav-links">
            <button
              className={page === "Welcome" ? "nav-item active" : "nav-item"}
              onClick={() => go("Welcome")}
            >
              Home
            </button>
            <button
              className="nav-item"
              onClick={() => scrollTo("how-it-works")}
            >
              How it works
            </button>
            <button
              className="nav-item"
              onClick={() => scrollTo("fee-schedule")}
            >
              Fee schedule
            </button>
            <button
              className={page === "Verify" ? "nav-item active" : "nav-item"}
              onClick={() => {
                prove(null);
                go("Verify");
              }}
            >
              <ScanLine /> Verify PDF
            </button>
          </div>
          <div className="subnav-actions">
            {!u && (
              <button
                className="nav-ghost"
                onClick={() => go("Register")}
              >
                Register
              </button>
            )}
            <button
              className="nav-gold"
              onClick={() => go(u ? "Overview" : "Sign in")}
            >
              {u ? "Dashboard" : "Sign in"}
              <ArrowRight />
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
  let verifyBox = (
    <div className="panel narrow">
      <ScanLine />
      <h2>Check a certificate</h2>
      <p>
        Enter the number printed below the certificate title or follow its QR
        link.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          let v = values(e);
          run(() => verify(v.serial.trim().toUpperCase()));
        }}
      >
        <Field
          label="Genuineness number"
          name="serial"
          defaultValue={initial || ""}
          placeholder="DEMO-…"
        />
        <button>
          Check status <ArrowRight />
        </button>
      </form>
      {proof && (
        <div className="notice">
          <Status s={proof.state} />
          <h3>{proof.serial}</h3>Issued {date(proof.issued)}
          <p>Preview registry only. Check the exact PDF below.</p>
          <input
            type="file"
            accept=".pdf"
            onChange={async (e) => {
              let f = e.target.files[0];
              if (f) {
                let sum = Array.from(
                  new Uint8Array(
                    await crypto.subtle.digest(
                      "SHA-256",
                      await f.arrayBuffer(),
                    ),
                  ),
                )
                  .map((x) => x.toString(16).padStart(2, "0"))
                  .join("");
                say(
                  sum === proof.checksum
                    ? "Exact file match. Check the status above."
                    : "File mismatch. This PDF differs from the issued file.",
                );
              }
            }}
          />
        </div>
      )}
    </div>
  );
  if (!u || page === "Verify")
    return (
      <>
        {feedback}
        {header}
        {page === "Welcome" ? (
          <main className="home-main">
            <section className="hero-banner">
              <div className="hero-inner hero-split">
                <div className="hero-content">
                  <div className="hero-pill">
                    <ShieldCheck />
                    <span>Official Online Portal &nbsp;•&nbsp; Genuineness Verification</span>
                  </div>
                  <h1>
                    Certificate
                    <br />
                    <em>Genuineness</em>
                    <br />
                    Verification.
                  </h1>
                  <p>
                    Apply for multiple academic certificates in one request, track
                    section review in real time, and download your digitally
                    signed PDF with QR verification proof.
                  </p>
                  <div className="hero-cta">
                    <button
                      className="gold"
                      onClick={() => go(u ? "New application" : "Register")}
                    >
                      <GraduationCap />
                      {u ? "Start new application" : "Register as a student"}
                      <ArrowRight />
                    </button>
                    <button
                      className="ghost"
                      onClick={() => {
                        prove(null);
                        go("Verify");
                      }}
                    >
                      <ScanLine /> Verify a certificate
                    </button>
                  </div>
                </div>
                <div className="hero-media">
                  <div className="hero-photo-frame">
                    <img
                      src="/campus-hero.jpg"
                      alt="Periyar University Main Campus, Salem"
                      className="hero-photo"
                    />
                  </div>
                  <div className="hero-photo-caption">
                    <strong>Periyar University Main Campus</strong>
                    <span>Salem - 636 011, Tamil Nadu</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="highlights-wrap">
              <div className="quick-actions">
                <button
                  className="quick-card"
                  onClick={() => go(u ? "New application" : "Register")}
                >
                  <i>
                    <Files />
                  </i>
                  <div className="quick-card-text">
                    <strong>Apply for Verification</strong>
                    <span>Submit your certificate copies online in minutes.</span>
                  </div>
                  <ChevronRight className="quick-arrow" />
                </button>
                <button
                  className="quick-card"
                  onClick={() => go(u ? "Overview" : "Sign in")}
                >
                  <i>
                    <History />
                  </i>
                  <div className="quick-card-text">
                    <strong>Track Application Status</strong>
                    <span>Sign in to check review updates and download receipts.</span>
                  </div>
                  <ChevronRight className="quick-arrow" />
                </button>
                <button
                  className="quick-card"
                  onClick={() => {
                    prove(null);
                    go("Verify");
                  }}
                >
                  <i>
                    <ScanLine />
                  </i>
                  <div className="quick-card-text">
                    <strong>Verify Issued Certificate</strong>
                    <span>Confirm genuineness number &amp; PDF authenticity instantly.</span>
                  </div>
                  <ChevronRight className="quick-arrow" />
                </button>
              </div>
            </section>

            <section className="home-section" id="how-it-works">
              <div className="section-head">
                <small>SIMPLE DIGITAL WORKFLOW</small>
                <h2>How verification works</h2>
                <p>
                  Three transparent steps from submitting your certificate copies
                  to receiving an authenticated digital verification record.
                </p>
              </div>
              <div className="steps-grid">
                {[
                  [
                    Files,
                    "01",
                    "Apply & upload online",
                    "Enter your academic details and upload clear PDF, JPG or PNG copies of up to six certificates in one request.",
                  ],
                  [
                    ClipboardCheck,
                    "02",
                    "Track section review",
                    "Complete one simulated payment. Follow verification officer decisions, correction requests and status updates live.",
                  ],
                  [
                    FileCheck2,
                    "03",
                    "Download signed PDF",
                    "Once approved by the administrator, download your CMS-signed PDF and verify its QR code or SHA-256 checksum anytime.",
                  ],
                ].map(([I, num, title, desc]) => (
                  <article className="step-card" key={title}>
                    <div className="step-card-top">
                      <i>
                        <I />
                      </i>
                      <span className="step-num">STEP {num}</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="home-section fee-section" id="fee-schedule">
              <div className="section-head">
                <small>ILLUSTRATIVE PRICING</small>
                <h2>Certificate fee schedule</h2>
                <p>
                  Standard demonstration rates in INR. Saved applications always
                  retain their original fee amounts.
                </p>
              </div>
              <div className="fee-grid">
                {fees
                  .filter((f) => f.active)
                  .map((f) => (
                    <div className="fee-card" key={f.id}>
                      <div className="fee-card-left">
                        <i>
                          <FileText />
                        </i>
                        <div>
                          <h3>{f.title}</h3>
                          <span>Per certificate copy</span>
                        </div>
                      </div>
                      <strong className="fee-amount">{money(f.amount)}</strong>
                    </div>
                  ))}
              </div>
            </section>

            <section className="home-section">
              <div className="verify-cta">
                <div className="verify-cta-copy">
                  <small>FOR EMPLOYERS &amp; INSTITUTIONS</small>
                  <h2>Verify an issued certificate instantly</h2>
                  <p>
                    Enter the genuineness number printed on the PDF to check its
                    live registry status and compare its exact SHA-256 file hash.
                  </p>
                </div>
                <form
                  className="verify-cta-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    let serial = values(e).serial.trim().toUpperCase();
                    if (!serial) return;
                    go("Verify");
                    run(() => verify(serial));
                  }}
                >
                  <div className="verify-input-wrap">
                    <Search />
                    <input
                      name="serial"
                      required
                      maxLength={50}
                      placeholder="Enter number (e.g. DEMO-...)"
                      aria-label="Genuineness number"
                    />
                  </div>
                  <button className="gold">
                    Check status <ArrowRight />
                  </button>
                </form>
              </div>
            </section>
          </main>
        ) : (
          <section className="auth-stage">
            {page === "Verify" ? (
              verifyBox
            ) : (
              <div className="auth-shell">
                <div className="auth-brand-panel">
                  <img
                    src="/campus-hero.jpg"
                    alt="Periyar University Main Campus, Salem"
                    className="auth-bg-img"
                  />
                  <div className="auth-bg-overlay" />
                  <div className="auth-brand-top">
                    <img
                      src="/pu-logo.png"
                      alt="Periyar University"
                      className="auth-emblem"
                    />
                    <div className="auth-brand-meta">
                      <strong>Periyar University</strong>
                      <span>Genuineness Portal</span>
                    </div>
                  </div>
                  <div className="auth-brand-bottom">
                    <h2>
                      {page === "Register" ? (
                        <>
                          Start your <em>verification</em> journey.
                        </>
                      ) : (
                        <>
                          Trusted academic <em>verification.</em>
                        </>
                      )}
                    </h2>
                    <p>
                      {page === "Register"
                        ? "Apply online for multiple certificates, track section review live, and download your signed PDF."
                        : "Unified access for students, verification staff and university administrators."}
                    </p>
                    <div className="auth-brand-foot">
                      <span>State University · NAAC A++ Grade</span>
                      <span>Salem - 636 011, Tamil Nadu</span>
                    </div>
                  </div>
                </div>

                <div className="auth-form-panel">
                  <div className="auth-tabs" role="tablist" aria-label="Account access">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={page === "Sign in"}
                      className={page === "Sign in" ? "auth-tab active" : "auth-tab"}
                      onClick={() => go("Sign in")}
                    >
                      Sign in
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={page === "Register"}
                      className={page === "Register" ? "auth-tab active" : "auth-tab"}
                      onClick={() => go("Register")}
                    >
                      Register
                    </button>
                  </div>

                  <div className="auth-form-head">
                    <small>
                      {page === "Register"
                        ? "STUDENT REGISTRATION"
                        : "SECURE SIGN IN"}
                    </small>
                    <h3>
                      {page === "Register"
                        ? "Create a student account"
                        : "Sign in to your dashboard"}
                    </h3>
                    <p>
                      {page === "Register"
                        ? "Use fictional records for this presentation build."
                        : "Student, section staff and administrator sign in."}
                    </p>
                  </div>

                  <form
                    className="auth-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      let v = values(e);
                      if (page === "Register" && v.password !== v.repeat)
                        return say("Passwords must match.");
                      act(
                        page === "Register" ? "register" : "login",
                        v,
                        page === "Register" ? "Sign in" : "Overview",
                      );
                    }}
                    key={page}
                  >
                    {page === "Register" && (
                      <>
                        <Field
                          name="name"
                          label="Full name"
                          placeholder="e.g. Ananya Raman"
                        />
                        <Field
                          name="mobile"
                          label="Mobile number"
                          pattern="[0-9]{10}"
                          maxLength={10}
                          placeholder="10-digit mobile number"
                        />
                      </>
                    )}
                    <Field
                      type="email"
                      name="email"
                      label="Email address"
                      placeholder="name@example.com"
                    />
                    <Field
                      type="password"
                      name="password"
                      label="Password"
                      minLength={10}
                      placeholder="At least 10 characters"
                    />
                    {page === "Register" && (
                      <Field
                        name="repeat"
                        type="password"
                        label="Confirm password"
                        placeholder="Re-enter your password"
                      />
                    )}
                    <button className="auth-submit">
                      {page === "Register"
                        ? "Create student account"
                        : "Sign in to portal"}
                      <ArrowRight />
                    </button>
                  </form>

                  <div className="auth-switch">
                    <span>
                      {page === "Register"
                        ? "Already have an account?"
                        : "New student?"}
                    </span>
                    <button
                      type="button"
                      className="link"
                      onClick={() =>
                        go(page === "Register" ? "Sign in" : "Register")
                      }
                    >
                      {page === "Register" ? "Sign in here" : "Create an account"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}
        <footer className="site-footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <img src="/pu-logo.png" alt="Periyar University" />
              <div>
                <strong>Periyar University</strong>
                <span>State University - NAAC A++ Grade</span>
                <p>Salem - 636 011, Tamil Nadu, India.</p>
              </div>
            </div>
            <div className="footer-links">
              <button onClick={() => go("Welcome")}>Home</button>
              <button
                onClick={() => {
                  prove(null);
                  go("Verify");
                }}
              >
                Verify PDF
              </button>
              <button onClick={() => go("Sign in")}>Sign in</button>
              <button onClick={() => go("Register")}>Register</button>
            </div>
          </div>
          <div className="footer-bottom">
            Periyar University &nbsp;/&nbsp; Certificate Genuineness Portal
            &nbsp;·&nbsp; Demonstration preview build. Use fictional data only.
          </div>
        </footer>
      </>
    );
  let tabs = [
    ["Overview", LayoutDashboard],
    ...(student ? [["New application", Plus]] : []),
    ["Applications", Files],
    ...(staff ? [] : [["Payments", Receipt]]),
    ["Certificates", FileCheck2],
    ...(admin
      ? [
          ["Staff access", Users],
          ["Fees", Settings2],
          ["Audit log", History],
        ]
      : []),
    ["Account", KeyRound],
  ];
  let rows = apps.filter(
    (a) =>
      (page !== "Payments" || a.tx) &&
      (page !== "Certificates" || a.serial) &&
      (!filter || a.state === filter) &&
      JSON.stringify(a).toLowerCase().includes(search.toLowerCase()),
  );
  function csv() {
    let keys = [
      "code",
      "name",
      "email",
      "state",
      "total",
      "tx",
      "created",
      "serial",
      "officer",
    ];
    let file = [
      keys.join(","),
      ...rows.map((a) =>
        keys
          .map(
            (k) =>
              '"' +
              String(a[k] || "")
                .replace(/"/g, '""')
                .replace(/^[=+@-]/, "'$&") +
              '"',
          )
          .join(","),
      ),
    ].join("\r\n");
    let l = document.createElement("a");
    l.href = URL.createObjectURL(new Blob([file], { type: "text/csv" }));
    l.download = "Portal-report.csv";
    l.click();
    URL.revokeObjectURL(l.href);
  }
  const list = (
    <div className="panel">
      <div className="between">
        <h3>
          {page === "Overview"
            ? "Recent applications"
            : rows.length + " records"}
        </h3>
        {page === "Overview" ? (
          <button className="link" onClick={() => go("Applications")}>
            View all <ArrowRight />
          </button>
        ) : (
          admin && (
            <button className="secondary" onClick={csv}>
              <Download /> Export CSV
            </button>
          )
        )}
      </div>
      {page !== "Overview" && (
        <div className="row">
          <input
            type="search"
            aria-label="Search"
            placeholder="Search name, register no. or ID"
            value={search}
            onChange={(e) => find(e.target.value)}
          />
          <select
            aria-label="Filter by status"
            value={filter}
            onChange={(e) => select(e.target.value)}
          >
            <option value="">All statuses</option>
            {[...new Set(apps.map((a) => a.state))].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      )}
      {page === "Payments" && (
        <p>
          Simulated payments · {money(rows.reduce((n, a) => n + a.total, 0))}{" "}
          total
        </p>
      )}
      {!rows.length && (
        <center>
          <Files />
          <h3>No records here yet</h3>
          <p>
            {student
              ? "Applications and documents will appear here."
              : "Refresh to check for new submissions."}
          </p>
        </center>
      )}
      {rows.length > 0 && (
        <div className="record-head" aria-hidden="true">
          <span>Applicant &amp; ID</span>
          <span>
            {page === "Payments"
              ? "Transaction / Reg. No."
              : page === "Certificates"
                ? "Certificate Serial / Reg. No."
                : "Programme / Reg. No."}
          </span>
          <span>Amount</span>
          <span>Status</span>
          <span />
        </div>
      )}
      {rows.slice(0, page === "Overview" ? 5 : rows.length).map((a) => (
        <button
          className="record"
          key={a.code}
          onClick={() => run(() => detail(a.code))}
        >
          <span>
            <b>{a.academic.name}</b>
            <p>
              {a.code} · {date(a.created)}
            </p>
          </span>
          <span>
            {page === "Payments"
              ? a.tx
              : page === "Certificates"
                ? a.serial
                : a.academic.programme}
            <p>{a.academic.register}</p>
          </span>
          <strong>{money(a.total)}</strong>
          <Status s={a.state} />
          <ChevronRight />
        </button>
      ))}
    </div>
  );
  return (
    <div className="shell">
      {feedback}
      <aside className={menu ? "on" : ""}>
        <Brand />
        <small>
          {student ? "STUDENT" : staff ? "VERIFICATION STAFF" : "ADMINISTRATOR"}
        </small>
        {tabs.map(([p, I]) => (
          <button
            className={page === p ? "active" : ""}
            key={p}
            onClick={() =>
              run(async () => {
                await refresh();
                go(p);
              })
            }
          >
            <I />
            {p}
          </button>
        ))}
        <button onClick={() => act("logout")}>
          <LogOut /> Sign out
        </button>
      </aside>
      <main className="desk">
        <div className="between top">
          <div className="top-left">
            <button className="icon mobile" onClick={() => toggle(!menu)}>
              {menu ? <X /> : <Menu />}
            </button>
            <small>
              PERIYAR UNIVERSITY &nbsp;/&nbsp;{" "}
              {admin
                ? "ADMINISTRATION"
                : staff
                  ? "VERIFICATION SECTION"
                  : "STUDENT PORTAL"}
            </small>
          </div>
          <div className="top-right">
            <button
              className="icon refresh-btn"
              aria-label="Refresh"
              title="Refresh data"
              onClick={() =>
                run(async () => {
                  await refresh();
                  if (page === "Application") await detail(record.a.code);
                })
              }
            >
              <RefreshCw />
            </button>
            <div className="user-chip">
              <i>{u.name[0]}</i>
              <div>
                <strong>{u.name}</strong>
                <span>
                  {admin ? "Administrator" : staff ? "Staff Officer" : "Student"}
                </span>
              </div>
            </div>
          </div>
        </div>
        {page === "Overview" ? (
          <section className="dash-hero">
            <div className="dash-hero-copy">
              <small>
                {admin
                  ? "ADMINISTRATOR CONTROL PANEL"
                  : staff
                    ? "VERIFICATION SECTION DESK"
                    : "STUDENT DASHBOARD"}
              </small>
              <h2>
                Welcome,{" "}
                <em>
                  {admin ? "Administrator" : u.name.split(" ")[0]}
                </em>
              </h2>
              <p>
                {admin
                  ? "Monitor certificate verification requests, review team workload, fee schedule and issued signed PDFs."
                  : staff
                    ? "Review submitted certificate copies, request corrections and record verification decisions."
                    : "Submit new verification requests, track section review status and download your signed PDFs."}
              </p>
            </div>
            <div className="dash-hero-action">
              {student ? (
                <button
                  className="gold"
                  onClick={() => go("New application")}
                >
                  <Plus /> New application
                </button>
              ) : (
                <button
                  className="gold"
                  onClick={() => go("Applications")}
                >
                  <Files /> View all applications <ArrowRight />
                </button>
              )}
            </div>
          </section>
        ) : (
          <div className="between page-title-row">
            <div>
              <small>
                {admin ? "ADMIN PANEL" : staff ? "STAFF DESK" : "STUDENT"}
              </small>
              <h2>{page}</h2>
            </div>
            {student && page === "Applications" && (
              <button onClick={() => go("New application")}>
                <Plus /> New application
              </button>
            )}
          </div>
        )}
        {page === "Overview" && (
          <section className="stats">
            {[
              ["All applications", "", Files],
              [
                student ? "Needs correction" : "Awaiting review",
                student ? "Correction requested" : "Submitted",
                ClipboardCheck,
              ],
              ["Verified", "Verified", ShieldCheck],
              ["Issued", "Issued", FileCheck2],
            ].map(([label, s, I]) => (
              <button
                key={label}
                className="stat-card"
                onClick={() => {
                  go("Applications");
                  select(s);
                }}
              >
                <div className="stat-top">
                  <span>{label}</span>
                  <i>
                    <I />
                  </i>
                </div>
                <strong>
                  {apps.filter((a) => !s || a.state === s).length}
                </strong>
                <p>View records →</p>
              </button>
            ))}
          </section>
        )}
        {["Overview", "Applications", "Payments", "Certificates"].includes(
          page,
        ) && list}
        {page === "New application" && <Apply {...{ fees, u, act, run, go }} />}
        {page === "Application" && (
          <Detail
            key={record.a.code + record.a.version}
            {...{ record, u, act, run, go, admin, staff, student }}
          />
        )}
        {page === "Fees" && (
          <div className="panel">
            <h3>Fee schedule</h3>
            <p>
              Illustrative rates in INR. Saved applications retain their
              original fees.
            </p>
            {[...fees, {}].map((f) => (
              <form
                key={f.id || "add"}
                className="line"
                onSubmit={(e) => {
                  e.preventDefault();
                  let v = values(e);
                  act("fee", { ...v, id: f.id, active: !!v.active });
                }}
              >
                {f.id ? (
                  <b>{f.title}</b>
                ) : (
                  <Field
                    name="title"
                    label="New certificate type"
                    maxLength={50}
                  />
                )}
                <Field
                  type="number"
                  label="Fee (INR)"
                  min="1"
                  max="100000"
                  defaultValue={f.amount}
                  name="amount"
                />
                {f.id && (
                  <label>
                    <input
                      type="checkbox"
                      name="active"
                      defaultChecked={f.active}
                    />{" "}
                    Enabled
                  </label>
                )}
                <button>{f.id ? "Save" : "Add type"}</button>
              </form>
            ))}
          </div>
        )}
        {page === "Staff access" && (
          <div className="panel">
            <h3>Common verification section</h3>
            {team.map((t) => (
              <div className="line" key={t.id}>
                <b>{t.name}</b>
                {t.email}
                <button
                  className="secondary"
                  onClick={() => act("team", { id: t.id })}
                >
                  {t.active ? "Disable" : "Enable"}
                </button>
              </div>
            ))}
            <h3>Add staff</h3>
            <form
              className="row"
              onSubmit={(e) => {
                e.preventDefault();
                act("team", values(e));
                e.target.reset();
              }}
            >
              <Field label="Name" name="name" />
              <Field label="Email" type="email" name="email" />
              <Field
                label="Initial password"
                type="password"
                minLength={10}
                name="password"
              />
              <button>Create account</button>
            </form>
          </div>
        )}
        {page === "Audit log" && (
          <div className="panel">
            <h3>Latest 300 events</h3>
            {logs.map((l) => (
              <div className="line" key={l.id}>
                <div>
                  <strong>{l.event}</strong>
                  <p>
                    {l.code} {l.note}
                  </p>
                </div>
                {l.name} · {new Date(l.created).toLocaleString()}
              </div>
            ))}
          </div>
        )}
        {page === "Account" && (
          <div className="panel narrow">
            <h3>{u.name}</h3>
            <p>
              {u.email} {u.mobile}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                act("password", values(e));
                e.target.reset();
              }}
            >
              <Field label="Current password" name="old" type="password" />
              <Field
                name="password"
                label="New password"
                type="password"
                minLength={10}
              />
              <button>Change password</button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
function Status({ s }) {
  return <span className={"badge " + s.split(" ")[0]}>{s}</span>;
}
const read = (f) =>
  new Promise((resolve, reject) => {
    if (!f || f.size > 5242880)
      return reject(Error("Choose a PDF, JPG or PNG up to 5 MB."));
    let r = new FileReader();
    r.onload = () => resolve(r.result.split(",")[1]);
    r.onerror = () => reject(Error("Cannot read this file."));
    r.readAsDataURL(f);
  });
function Academic({ info }) {
  return (
    <div className="grid">
      {Object.entries(fields).map(([k, label]) => (
        <Field
          key={k}
          label={label}
          name={k}
          maxLength={k === "register" ? 32 : 80}
          defaultValue={info[k]}
          type={k === "passing" ? "month" : "text"}
        />
      ))}
    </div>
  );
}
function Apply({ fees, u, act, run, go }) {
  let options = fees.filter((f) => f.active),
    fresh = () => ({ key: crypto.randomUUID(), id: options[0]?.id }),
    [items, put] = use([fresh()]),
    [preview, show] = use(null);
  if (!options.length) return <p>No active fees. Contact the administrator.</p>;
  let total = items.reduce(
    (sum, d) => sum + fees.find((f) => f.id === d.id).amount,
    0,
  );
  return (
    <div className="panel">
      <small>
        01 &nbsp; ACADEMIC DETAILS &nbsp; / &nbsp; 02 &nbsp; REVIEW &nbsp; /
        &nbsp; 03 &nbsp; PAYMENT
      </small>
      <form
        hidden={!!preview}
        onSubmit={(e) => {
          e.preventDefault();
          let v = new FormData(e.target);
          run(async () => {
            let academic = Object.fromEntries(
                Object.keys(fields).map((k) => [k, v.get(k)]),
              ),
              docs = await Promise.all(
                items.map(async (d) => ({
                  ...d,
                  number: v.get(d.key),
                  data: await read(v.get("file" + d.key)),
                  ...fees.find((f) => f.id === d.id),
                })),
              );
            show({ academic, docs });
            window.scrollTo(0, 0);
          });
        }}
      >
        <h3>Academic details</h3>
        <Academic info={{ name: u.name }} />
        <h3>Certificate copies</h3>
        <p>
          Use sample records only. PDF, JPG or PNG up to 5 MB each. Add up to
          six documents.
        </p>
        {items.map((d, i) => (
          <div className="doc" key={d.key}>
            <label>
              Certificate {i + 1}
              <select
                value={d.id}
                onChange={(e) =>
                  put(
                    items.map((x) =>
                      x === d ? { ...x, id: +e.target.value } : x,
                    ),
                  )
                }
              >
                {options.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.title} · {money(f.amount)}
                  </option>
                ))}
              </select>
            </label>
            <Field name={d.key} label="Document number" maxLength={36} />
            <Field
              type="file"
              label="Upload copy"
              accept=".jpg,.jpeg,.png,.pdf"
              name={"file" + d.key}
            />
            {items.length > 1 && (
              <button
                type="button"
                className="icon"
                aria-label="Remove"
                onClick={() => put(items.filter((x) => x !== d))}
              >
                <Trash2 />
              </button>
            )}
          </div>
        ))}
        {items.length < 6 && (
          <button
            type="button"
            className="link"
            onClick={() => put([...items, fresh()])}
          >
            <Plus /> Add certificate
          </button>
        )}
        <div className="between">
          <h3>Total {money(total)}</h3>
          <button>
            Review application <ArrowRight />
          </button>
        </div>
      </form>
      {preview && (
        <>
          <h3>Review your details</h3>
          <Summary a={preview} />
          {preview.docs.map((d) => (
            <div key={d.key} className="line">
              {d.title} · {d.number}
              <b>{money(d.amount)}</b>
            </div>
          ))}
          <div className="between">
            <button className="secondary" onClick={() => show(null)}>
              Edit
            </button>
            <button onClick={() => act("apply", preview)}>
              Continue to payment · {money(total)}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
function Summary({ a }) {
  return (
    <div className="grid summary">
      {Object.entries(fields).map(([k, l]) => (
        <div key={k}>
          <p>{l}</p>
          <b>{a.academic[k]}</b>
        </div>
      ))}
    </div>
  );
}
function Detail({ record, u, act, run, go, admin, staff, student }) {
  let { a, docs, events } = record,
    s = a.state,
    review = staff && s === "In review" && a.owner === u.id,
    correct = student && s === "Correction requested",
    url = "/api/file?code=" + a.code + "&";
  let [note, write] = use(""),
    [results, mark] = use({});
  return (
    <>
      <button className="link" onClick={() => go("Applications")}>
        <ArrowLeft /> All applications
      </button>
      <div className="columns">
        <section className="panel">
          <div className="between">
            <h3>{a.code}</h3>
            <Status s={s} />
          </div>
          {events[0]?.note && <p className="notice">{events[0].note}</p>}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              let v = new FormData(e.target);
              run(async () => {
                let replacements = await Promise.all(
                  docs
                    .filter((d) => d.decision === "Correction")
                    .map(async (d) => ({
                      id: d.id,
                      number: v.get("num" + d.id),
                      data: await read(v.get("file" + d.id)),
                    })),
                );
                act("correct", {
                  docs: replacements,
                  academic: Object.fromEntries(
                    Object.keys(fields).map((k) => [k, v.get(k)]),
                  ),
                });
              });
            }}
          >
            {correct ? <Academic info={a.academic} /> : <Summary a={a} />}
            <h3>Documents ({docs.length})</h3>
            {docs.map((d) => (
              <div className="line" key={d.id}>
                <div>
                  <b>{d.title}</b>
                  <p>
                    {d.number} · {money(d.amount)}
                  </p>
                </div>
                <a className="link" target="_blank" href={url + "id=" + d.id}>
                  <Eye /> Preview
                </a>
                {d.decision && <Status s={d.decision} />}
                {review && (
                  <select
                    aria-label={"Decision for " + d.number}
                    onChange={(e) =>
                      mark({ ...results, [d.id]: e.target.value })
                    }
                  >
                    <option value="">Decision</option>
                    <option>Verified</option>
                    <option>Correction</option>
                    <option>Rejected</option>
                  </select>
                )}
                {correct && d.decision === "Correction" && (
                  <>
                    <Field
                      label="Document number"
                      maxLength={36}
                      name={"num" + d.id}
                      defaultValue={d.number}
                    />
                    <Field
                      label="Replacement"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      name={"file" + d.id}
                    />
                  </>
                )}
              </div>
            ))}
            {correct && <button>Resubmit without payment</button>}
          </form>
          <div className="between">
            <b>Total {money(a.total)}</b>
            {a.tx && (
              <a className="link" target="_blank" href={url + "kind=receipt"}>
                <Receipt /> Receipt PDF
              </a>
            )}
          </div>
          {student && s === "Payment pending" && (
            <div className="notice">
              <h3>Test checkout</h3>
              <p>
                One simulated payment for all documents. No funds will move.
              </p>
              <div className="row">
                <button onClick={() => act("pay")}>
                  Simulate payment · {money(a.total)}
                </button>
                <button
                  className="secondary"
                  onClick={() => act("pay", { fail: true })}
                >
                  Test failure
                </button>
              </div>
            </div>
          )}
          {staff && s === "Submitted" && (
            <button onClick={() => act("claim")}>
              Start manual review <ArrowRight />
            </button>
          )}
          {admin && s === "In review" && (
            <button onClick={() => act("release")}>
              Return to staff queue
            </button>
          )}
          {(review || (admin && ["Verified", "Issued"].includes(s))) && (
            <label>
              Remarks visible to the student
              <textarea
                maxLength={500}
                value={note}
                onChange={(e) => write(e.target.value)}
                placeholder="Required for corrections, returns, rejections and revocations"
              />
            </label>
          )}
          {review && (
            <button onClick={() => act("review", { note, results })}>
              Save verification decisions
            </button>
          )}
          {admin && s === "Verified" && (
            <div className="row">
              <button onClick={() => act("issue")}>
                <ShieldCheck /> Approve & issue PDF
              </button>
              <button
                className="secondary"
                onClick={() => act("return", { note })}
              >
                Return for review
              </button>
            </div>
          )}
          {s === "Issued" && (
            <div className="notice">
              <h3>{a.serial}</h3>
              <div className="row">
                <a
                  className="btn"
                  href={url + "kind=certificate"}
                  download={a.serial + ".pdf"}
                >
                  <Download /> Download PDF
                </a>
                <a
                  className="link"
                  target="_blank"
                  href={"/?verify=" + a.serial}
                >
                  <ScanLine /> Check QR record
                </a>
                {admin && (
                  <button
                    className="secondary"
                    onClick={() =>
                      note.trim() && confirm("Revoke this certificate?")
                        ? act("revoke", { note })
                        : !note.trim() && act("revoke", { note })
                    }
                  >
                    Revoke
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
        <section className="panel">
          <h3>Activity</h3>
          {events.map((e, i) => (
            <div className="event" key={i}>
              <b>{e.event}</b>
              <p>{new Date(e.created).toLocaleString()}</p>
              {e.note}
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
