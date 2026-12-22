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
    <div className="panel list-panel">
      <div className="between panel-head">
        <div>
          <small>
            {page === "Overview"
              ? "LATEST SUBMISSIONS"
              : page.toUpperCase()}
          </small>
          <h3>
            {page === "Overview"
              ? "Recent applications"
              : rows.length + (rows.length === 1 ? " record" : " records")}
          </h3>
        </div>
        {page === "Overview" ? (
          <button className="link" onClick={() => go("Applications")}>
            View all <ArrowRight />
          </button>
        ) : (
          admin && (
            <button className="btn-csv" onClick={csv}>
              <Download /> Export CSV
            </button>
          )
        )}
      </div>
      {page !== "Overview" && (
        <div className="filter-bar">
          <div className="search-wrap">
            <Search />
            <input
              type="search"
              aria-label="Search"
              placeholder="Search name, register no. or application ID..."
              value={search}
              onChange={(e) => find(e.target.value)}
            />
          </div>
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
        <div className="payments-banner">
          <span>Simulated payments collected</span>
          <strong>{money(rows.reduce((n, a) => n + a.total, 0))}</strong>
        </div>
      )}
      {!rows.length ? (
        <center className="empty-state">
          <i>
            <Files />
          </i>
          <h3>No records found</h3>
          <p>
            {student
              ? "Your applications and documents will appear here."
              : "Try clearing filters or refresh to check for new submissions."}
          </p>
        </center>
      ) : (
        <>
          <div className="record-head" aria-hidden="true">
            <span>APPLICANT</span>
            <span>
              {page === "Payments"
                ? "TRANSACTION"
                : page === "Certificates"
                  ? "SERIAL NO."
                  : "PROGRAMME"}
            </span>
            <span>AMOUNT</span>
            <span>STATUS</span>
            <span />
          </div>
          {rows.slice(0, page === "Overview" ? 5 : rows.length).map((a) => (
            <button
              className="record"
              key={a.code}
              onClick={() => run(() => detail(a.code))}
            >
              <span className="record-main">
                <b>{a.academic.name}</b>
                <p>
                  <span className="code-tag">{a.code}</span> · {date(a.created)}
                </p>
              </span>
              <span className="record-meta">
                <b>
                  {page === "Payments"
                    ? a.tx
                    : page === "Certificates"
                      ? a.serial
                      : a.academic.programme}
                </b>
                <p>{a.academic.register}</p>
              </span>
              <strong className="record-amount">{money(a.total)}</strong>
              <Status s={a.state} />
              <ChevronRight className="record-chev" />
            </button>
          ))}
        </>
      )}
    </div>
  );
  const roleLabel = student
    ? "STUDENT PORTAL"
    : staff
      ? "VERIFICATION STAFF"
      : "ADMINISTRATOR";
  const paidTotal = apps
    .filter((a) => a.tx)
    .reduce((n, a) => n + a.total, 0);
  const activeStaffCount = (team || []).filter((t) => t.active).length;
  const activeFeeCount = fees.filter((f) => f.active).length;
  const revokedCount = apps.filter((a) => a.state === "Revoked").length;
  return (
    <div className="shell">
      {feedback}
      <aside className={menu ? "on" : ""}>
        <Brand />
        <div className="aside-role">{roleLabel}</div>
        <div className="aside-nav">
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
              <span>{p}</span>
            </button>
          ))}
        </div>
        <button className="aside-logout" onClick={() => act("logout")}>
          <LogOut /> <span>Sign out</span>
        </button>
      </aside>
      <main className="desk">
        <div className="between top">
          <button className="icon mobile" onClick={() => toggle(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
          <div className="top-crumb">
            <small>PERIYAR UNIVERSITY</small>
            <span>{page === "Overview" ? "Dashboard" : page}</span>
          </div>
          <div className="row top-actions">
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
                <span>{u.role}</span>
              </div>
            </div>
          </div>
        </div>
        {page === "Overview" ? (
          <section className="dash-hero">
            <div className="dash-hero-copy">
              <small>
                {admin
                  ? "ADMINISTRATION CONSOLE"
                  : staff
                    ? "VERIFICATION SECTION"
                    : "STUDENT DASHBOARD"}
              </small>
              <h2>Welcome, {u.name.split(" ")[0]}</h2>
              <p>
                {admin
                  ? "Review verified requests, issue digitally signed PDFs, manage fee schedules, staff access and audit activity."
                  : staff
                    ? "Claim submitted applications, review uploaded certificates and record verification decisions."
                    : "Submit new certificate requests, track section review progress and download issued PDFs."}
              </p>
            </div>
            <div className="dash-hero-cta">
              {student && (
                <button
                  className="gold"
                  onClick={() => go("New application")}
                >
                  <Plus /> New application
                </button>
              )}
              {admin && (
                <button
                  className="gold"
                  onClick={() => {
                    go("Applications");
                    select("Verified");
                  }}
                >
                  <ShieldCheck /> Ready to issue (
                  {apps.filter((a) => a.state === "Verified").length})
                </button>
              )}
            </div>
          </section>
        ) : (
          <div className="between page-title-row">
            <div>
              <small>{roleLabel}</small>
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
          <>
            <section className="stats">
              {[
                ["All applications", "", Files, "navy"],
                [
                  student ? "Needs correction" : "Awaiting review",
                  student ? "Correction requested" : "Submitted",
                  ClipboardCheck,
                  "gold",
                ],
                ["Verified", "Verified", CheckCircle2, "teal"],
                ["Issued", "Issued", ShieldCheck, "blue"],
              ].map(([label, s, I, tone]) => (
                <button
                  key={label}
                  className={"stat-card tone-" + tone}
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
                  <em className="stat-link">
                    View records <ChevronRight />
                  </em>
                </button>
              ))}
            </section>
            {admin && (
              <section className="mini-metrics">
                <div className="mini-card">
                  <i>
                    <Receipt />
                  </i>
                  <div>
                    <span>Simulated revenue</span>
                    <strong>{money(paidTotal)}</strong>
                  </div>
                </div>
                <div className="mini-card">
                  <i>
                    <Users />
                  </i>
                  <div>
                    <span>Active staff</span>
                    <strong>{activeStaffCount}</strong>
                  </div>
                </div>
                <div className="mini-card">
                  <i>
                    <Settings2 />
                  </i>
                  <div>
                    <span>Active fee types</span>
                    <strong>{activeFeeCount}</strong>
                  </div>
                </div>
                <div className="mini-card">
                  <i>
                    <History />
                  </i>
                  <div>
                    <span>Revoked records</span>
                    <strong>{revokedCount}</strong>
                  </div>
                </div>
              </section>
            )}
          </>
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
          <div className="admin-stack">
            <div className="panel">
              <div className="between panel-head">
                <div>
                  <small>ILLUSTRATIVE RATES (INR)</small>
                  <h3>Configured certificate fees</h3>
                </div>
                <span className="pill-count">{fees.length} types</span>
              </div>
              <p className="panel-sub">
                Saved applications retain their original fee amounts even if
                rates are updated later.
              </p>
              <div className="fee-admin-list">
                {fees.map((f) => (
                  <form
                    key={f.id}
                    className={"fee-admin-row" + (f.active ? "" : " is-off")}
                    onSubmit={(e) => {
                      e.preventDefault();
                      let v = values(e);
                      act("fee", { ...v, id: f.id, active: !!v.active });
                    }}
                  >
                    <div className="fee-admin-title">
                      <i>
                        <FileText />
                      </i>
                      <div>
                        <b>{f.title}</b>
                        <span
                          className={
                            f.active ? "mini-status on" : "mini-status off"
                          }
                        >
                          {f.active ? "Enabled" : "Disabled"}
                        </span>
                      </div>
                    </div>
                    <div className="fee-admin-controls">
                      <label className="inline-field">
                        <span>Fee (₹)</span>
                        <input
                          required
                          type="number"
                          min="1"
                          max="100000"
                          defaultValue={f.amount}
                          name="amount"
                        />
                      </label>
                      <label className="toggle-check">
                        <input
                          type="checkbox"
                          name="active"
                          defaultChecked={f.active}
                        />
                        <span>Active</span>
                      </label>
                      <button>Save</button>
                    </div>
                  </form>
                ))}
              </div>
            </div>

            <div className="panel">
              <div className="panel-head">
                <small>ADD NEW TYPE</small>
                <h3>Add certificate fee</h3>
              </div>
              <form
                className="add-grid-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  let v = values(e);
                  act("fee", { ...v, active: true });
                  e.target.reset();
                }}
              >
                <Field
                  name="title"
                  label="Certificate type name"
                  maxLength={50}
                  placeholder="e.g. Migration Certificate"
                />
                <Field
                  type="number"
                  label="Fee amount (INR)"
                  min="1"
                  max="100000"
                  name="amount"
                  placeholder="e.g. 300"
                />
                <button className="form-end-btn">
                  <Plus /> Add certificate type
                </button>
              </form>
            </div>
          </div>
        )}
        {page === "Staff access" && (
          <div className="admin-stack">
            <div className="panel">
              <div className="between panel-head">
                <div>
                  <small>COMMON VERIFICATION SECTION</small>
                  <h3>Verification officers</h3>
                </div>
                <span className="pill-count">
                  {activeStaffCount} active / {team.length} total
                </span>
              </div>
              <p className="panel-sub">
                Disabling an officer immediately ends their active session and
                releases their in-review applications back to the queue.
              </p>
              <div className="staff-list">
                {team.map((t) => (
                  <div className="staff-card" key={t.id}>
                    <div className="staff-info">
                      <i className="staff-avatar">{t.name[0]}</i>
                      <div>
                        <b>{t.name}</b>
                        <p>{t.email}</p>
                      </div>
                    </div>
                    <div className="staff-actions">
                      <span
                        className={
                          t.active ? "mini-status on" : "mini-status off"
                        }
                      >
                        {t.active ? "Active" : "Disabled"}
                      </span>
                      <button
                        className={t.active ? "secondary" : "btn-enable"}
                        onClick={() => act("team", { id: t.id })}
                      >
                        {t.active ? "Disable" : "Enable"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <div className="panel-head">
                <small>NEW ACCOUNT</small>
                <h3>Add verification staff</h3>
              </div>
              <form
                className="add-staff-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  act("team", values(e));
                  e.target.reset();
                }}
              >
                <Field label="Full name" name="name" placeholder="Officer name" />
                <Field
                  label="Email address"
                  type="email"
                  name="email"
                  placeholder="staff@example.com"
                />
                <Field
                  label="Initial password"
                  type="password"
                  minLength={10}
                  name="password"
                  placeholder="At least 10 characters"
                />
                <button className="form-end-btn">
                  <Plus /> Create account
                </button>
              </form>
            </div>
          </div>
        )}
        {page === "Audit log" && (
          <div className="panel">
            <div className="between panel-head">
              <div>
                <small>SECURITY &amp; ACTIVITY TRAIL</small>
                <h3>Latest 300 events</h3>
              </div>
              <span className="pill-count">{logs.length} entries</span>
            </div>
            {!logs.length ? (
              <center className="empty-state">
                <i>
                  <History />
                </i>
                <h3>No audit entries yet</h3>
              </center>
            ) : (
              <div className="audit-list">
                {logs.map((l) => (
                  <div className="audit-row" key={l.id}>
                    <div className="audit-main">
                      <div className="audit-title">
                        <strong>{l.event}</strong>
                        {l.code && <span className="code-tag">{l.code}</span>}
                      </div>
                      {l.note && <p>{l.note}</p>}
                    </div>
                    <div className="audit-meta">
                      <span className="audit-user">{l.name}</span>
                      <time>{new Date(l.created).toLocaleString()}</time>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {page === "Account" && (
          <div className="account-grid">
            <div className="panel account-profile">
              <div className="account-avatar">{u.name[0]}</div>
              <small>{roleLabel}</small>
              <h3>{u.name}</h3>
              <div className="account-meta">
                <div>
                  <span>Email</span>
                  <b>{u.email}</b>
                </div>
                {u.mobile && (
                  <div>
                    <span>Mobile</span>
                    <b>{u.mobile}</b>
                  </div>
                )}
              </div>
            </div>
            <div className="panel">
              <div className="panel-head">
                <small>SECURITY</small>
                <h3>Change password</h3>
              </div>
              <p className="panel-sub">
                Updating your password will sign out all other active sessions.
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
                  placeholder="At least 10 characters"
                />
                <button className="auth-submit">
                  <KeyRound /> Update password
                </button>
              </form>
            </div>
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
      <button className="link back-link" onClick={() => go("Applications")}>
        <ArrowLeft /> Back to applications
      </button>
      <div className="columns">
        <section className="panel detail-panel">
          <div className="detail-banner">
            <div>
              <small>APPLICATION RECORD</small>
              <h3>{a.code}</h3>
              <p>{a.academic.name} · {a.academic.register}</p>
            </div>
            <Status s={s} />
          </div>
          {events[0]?.note && (
            <div className="detail-remark">
              <small>LATEST REMARK</small>
              <p>{events[0].note}</p>
            </div>
          )}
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
            <div className="subhead">
              <h3>Documents</h3>
              <span className="pill-count">{docs.length}</span>
            </div>
            <div className="doc-list">
              {docs.map((d) => (
                <div className="doc-row" key={d.id}>
                  <div className="doc-row-main">
                    <i>
                      <FileText />
                    </i>
                    <div>
                      <b>{d.title}</b>
                      <p>
                        {d.number} · {money(d.amount)}
                      </p>
                    </div>
                  </div>
                  <div className="doc-row-actions">
                    <a
                      className="btn-preview"
                      target="_blank"
                      href={url + "id=" + d.id}
                    >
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
                  </div>
                  {correct && d.decision === "Correction" && (
                    <div className="doc-replace">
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
                    </div>
                  )}
                </div>
              ))}
            </div>
            {correct && <button>Resubmit without payment</button>}
          </form>
          <div className="detail-total">
            <div>
              <span>Total fee</span>
              <strong>{money(a.total)}</strong>
            </div>
            {a.tx && (
              <a
                className="btn-preview"
                target="_blank"
                href={url + "kind=receipt"}
              >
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
            <div className="action-box">
              <button className="secondary" onClick={() => act("release")}>
                Return to staff queue
              </button>
            </div>
          )}
          {(review || (admin && ["Verified", "Issued"].includes(s))) && (
            <div className="action-box">
              <label>
                Remarks visible to the student
                <textarea
                  maxLength={500}
                  value={note}
                  onChange={(e) => write(e.target.value)}
                  placeholder="Required for corrections, returns, rejections and revocations"
                />
              </label>
              {review && (
                <button onClick={() => act("review", { note, results })}>
                  Save verification decisions
                </button>
              )}
              {admin && s === "Verified" && (
                <div className="row">
                  <button
                    className="btn-issue"
                    onClick={() => act("issue")}
                  >
                    <ShieldCheck /> Approve &amp; issue PDF
                  </button>
                  <button
                    className="secondary"
                    onClick={() => act("return", { note })}
                  >
                    Return for review
                  </button>
                </div>
              )}
            </div>
          )}
          {s === "Issued" && (
            <div className="issued-card">
              <div className="issued-head">
                <ShieldCheck />
                <div>
                  <small>CERTIFICATE ISSUED</small>
                  <h3>{a.serial}</h3>
                </div>
              </div>
              <div className="row">
                <a
                  className="btn"
                  href={url + "kind=certificate"}
                  download={a.serial + ".pdf"}
                >
                  <Download /> Download PDF
                </a>
                <a
                  className="btn-preview"
                  target="_blank"
                  href={"/?verify=" + a.serial}
                >
                  <ScanLine /> Check QR record
                </a>
                {admin && (
                  <button
                    className="btn-revoke"
                    onClick={() => {
                      if (!note.trim())
                        return say("Enter a revocation reason in Remarks first.");
                      if (confirm("Revoke this certificate?"))
                        act("revoke", { note });
                    }}
                  >
                    Revoke certificate
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
        <section className="panel activity-panel">
          <div className="panel-head">
            <small>TIMELINE</small>
            <h3>Activity</h3>
          </div>
          {events.map((e, i) => (
            <div className="event" key={i}>
              <b>{e.event}</b>
              <p>{new Date(e.created).toLocaleString()}</p>
              {e.note && <span className="event-note">{e.note}</span>}
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
