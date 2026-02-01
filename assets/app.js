
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

(() => {
  const page = document.documentElement.getAttribute("data-page") || "";
  $$(".navlink").forEach(a => {
    if (a.dataset.page === page) a.classList.add("active");
  });
})();

(() => {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window) || els.length === 0) {
    els.forEach(e => e.classList.add("show"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) en.target.classList.add("show");
    });
  }, { threshold: 0.12 });
  els.forEach(e => io.observe(e));
})();

(() => {
  const btn = $("#backToTop");
  if (!btn) return;
  const onScroll = () => btn.classList.toggle("hidden", window.scrollY < 600);
  window.addEventListener("scroll", onScroll, { passive:true });
  onScroll();
  btn.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));
})();

function toast(msg){
  const t = $("#toast");
  if(!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._id);
  toast._id = setTimeout(() => t.classList.remove("show"), 2600);
}

(() => {
  const wrap = $("#tabs");
  if (!wrap) return;
  const tabs = $$(".tabbtn", wrap);
  const panels = $$(".tabpanel", wrap);
  const set = (id) => {
    tabs.forEach(b => b.classList.toggle("bg-[#E7C87A]", b.dataset.tab === id));
    tabs.forEach(b => b.classList.toggle("text-black", b.dataset.tab === id));
    tabs.forEach(b => b.classList.toggle("bg-zinc-900", b.dataset.tab !== id));
    panels.forEach(p => p.classList.toggle("hidden", p.dataset.tab !== id));
    history.replaceState(null, "", `#${id}`);
  };
  tabs.forEach(b => b.addEventListener("click", () => set(b.dataset.tab)));
  const hash = (location.hash || "").replace("#","");
  set(hash && panels.some(p=>p.dataset.tab===hash) ? hash : tabs[0].dataset.tab);
})();

(() => {
  $$(".faq-item").forEach(item => {
    const btn = $(".faq-q", item);
    const ans = $(".faq-a", item);
    if (!btn || !ans) return;
    btn.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      ans.style.maxHeight = open ? ans.scrollHeight + "px" : "0px";
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
})();

(() => {
  const modal = $("#modal");
  const back = $("#modalBackdrop");
  const img = $("#modalImg");
  const title = $("#modalTitle");
  const close = () => back && back.classList.remove("open");

  if (!back || !modal || !img) return;

  $$(".gallery-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const src = btn.dataset.src;
      const t = btn.dataset.title || "Preview";
      img.src = src;
      if (title) title.textContent = t;
      back.classList.add("open");
    });
  });

  $("#modalClose")?.addEventListener("click", close);
  back.addEventListener("click", (e) => { if (e.target === back) close(); });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
})();

(() => {
  const form = $("#quoteForm");
  if (!form) return;

  const req = (id) => {
    const el = $("#" + id);
    if (!el) return true;
    if (String(el.value || "").trim().length === 0) {
      el.classList.add("border-[#E7C87A]");
      el.classList.add("ring-2", "ring-[#E7C87A]/30");
      return false;
    }
    el.classList.remove("border-[#E7C87A]");
    el.classList.remove("ring-2", "ring-[#E7C87A]/30");
    return true;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = req("name") & req("email") & req("details");
    if (!ok) { toast("Please fill the required fields."); return; }

    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const phone = ($("#phone")?.value || "").trim();
    const date = ($("#date")?.value || "").trim();
    const type = ($("#type")?.value || "").trim();
    const location = ($("#location")?.value || "").trim();
    const details = $("#details").value.trim();

    const subject = `Quote Request — ${type || "SoundDrift Audio"}${date ? " — " + date : ""}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "N/A"}`,
      `Event Date: ${date || "N/A"}`,
      `Service Type: ${type || "N/A"}`,
      `Location/Venue: ${location || "N/A"}`,
      "",
      "Details:",
      details,
      "",
      "— Sent from SoundDrift Audio website"
    ].join("\n");

    const mailto = `mailto:sounddriftaudio@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    toast("Opening your email app…");
  });
})();
