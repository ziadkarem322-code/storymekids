import { useState, useRef } from "react";

// ══════════════════════════════════════════
//  ⚙️  CONFIG — حط هنا الـ Web App URL بتاع Google Apps Script
// ══════════════════════════════════════════
const GOOGLE_SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";

const ORANGE      = "#F57C20";
const ORANGE_PALE = "#FFF3E8";
const ORANGE_LIGHT = "#FFA055";
const WHITE       = "#FFFFFF";
const GRAY_LIGHT  = "#F5F5F5";
const GRAY_MID    = "#E0E0E0";
const GRAY_TEXT   = "#999";
const DARK        = "#2C1810";

// ── small UI helpers ──────────────────────
const Badge = ({ type }) => (
  <span style={{
    fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 20,
    marginRight: 4, verticalAlign: "middle", whiteSpace: "nowrap",
    background: type === "req" ? "#FFEAEA" : "#EAF4EA",
    color:      type === "req" ? "#D93025" : "#2E7D32",
    border: `1px solid ${type === "req" ? "#D93025" : "#2E7D32"}`,
  }}>{type === "req" ? "إلزامي" : "اختياري"}</span>
);

const Label = ({ children, req }) => (
  <div style={{ fontSize: 11, fontWeight: 700, color: ORANGE, marginBottom: 6 }}>
    {children} {req !== undefined && <Badge type={req ? "req" : "opt"} />}
  </div>
);

const Input = ({ value, onChange, placeholder, type = "text" }) => (
  <input
    type={type}
    value={value}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder || "..."}
    style={{
      width: "100%", padding: "11px 14px",
      border: `1.5px solid ${GRAY_MID}`, borderRadius: 10,
      fontSize: 14, color: DARK, background: GRAY_LIGHT,
      outline: "none", direction: "rtl",
    }}
    onFocus={e => e.target.style.borderColor = ORANGE}
    onBlur={e  => e.target.style.borderColor = GRAY_MID}
  />
);

const Textarea = ({ value, onChange, placeholder, rows = 3 }) => (
  <textarea
    value={value}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder || "..."}
    rows={rows}
    style={{
      width: "100%", padding: "11px 14px",
      border: `1.5px solid ${GRAY_MID}`, borderRadius: 10,
      fontSize: 13, color: DARK, background: GRAY_LIGHT,
      outline: "none", resize: "none", direction: "rtl",
    }}
    onFocus={e => e.target.style.borderColor = ORANGE}
    onBlur={e  => e.target.style.borderColor = GRAY_MID}
  />
);

const CheckGrid = ({ options, selected, onChange, cols = 2 }) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: "8px 10px" }}>
    {options.map(opt => {
      const active = selected.includes(opt);
      return (
        <div
          key={opt}
          onClick={() => onChange(active ? selected.filter(s => s !== opt) : [...selected, opt])}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "9px 12px", borderRadius: 10, cursor: "pointer",
            border: `1.5px solid ${active ? ORANGE : GRAY_MID}`,
            background: active ? ORANGE_PALE : WHITE, transition: "all .15s",
          }}
        >
          <div style={{
            width: 16, height: 16, borderRadius: 4, flexShrink: 0,
            border: `2px solid ${active ? ORANGE : GRAY_MID}`,
            background: active ? ORANGE : WHITE,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {active && <span style={{ color: WHITE, fontSize: 10 }}>✓</span>}
          </div>
          <span style={{ fontSize: 12.5, color: active ? DARK : "#555", fontWeight: active ? 600 : 400 }}>{opt}</span>
        </div>
      );
    })}
  </div>
);

const RadioGroup = ({ options, value, onChange }) => (
  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    {options.map(opt => {
      const active = value === opt;
      return (
        <div
          key={opt}
          onClick={() => onChange(opt)}
          style={{
            padding: "9px 18px", borderRadius: 24, cursor: "pointer",
            border: `1.5px solid ${active ? ORANGE : GRAY_MID}`,
            background: active ? ORANGE : WHITE,
            color: active ? WHITE : "#555",
            fontSize: 13, fontWeight: active ? 700 : 400, transition: "all .15s",
          }}
        >{opt}</div>
      );
    })}
  </div>
);

const PhotoUpload = ({ label, hint, value, onChange, req }) => {
  const ref = useRef();
  return (
    <div>
      {label && <Label req={req}>{label}</Label>}
      <div
        onClick={() => ref.current.click()}
        style={{
          border: `2px dashed ${value ? ORANGE : GRAY_MID}`,
          borderRadius: 14, background: value ? ORANGE_PALE : GRAY_LIGHT,
          padding: 14, textAlign: "center", cursor: "pointer",
          minHeight: 90, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 5,
        }}
      >
        {value ? (
          <>
            <img src={value} alt="" style={{ width: 64, height: 64, borderRadius: 10, objectFit: "cover", border: `2px solid ${ORANGE}` }} />
            <span style={{ fontSize: 10, color: ORANGE, fontWeight: 600 }}>✅ تم — اضغط للتغيير</span>
          </>
        ) : (
          <>
            <div style={{ fontSize: 28 }}>📷</div>
            {label ? <div style={{ fontSize: 11, fontWeight: 700, color: ORANGE }}>{label}</div>
                   : <div style={{ fontSize: 10, color: GRAY_TEXT }}>ارفع صورة</div>}
            {hint && <div style={{ fontSize: 10, color: GRAY_TEXT }}>{hint}</div>}
          </>
        )}
        <input ref={ref} type="file" accept="image/*" style={{ display: "none" }}
          onChange={e => {
            const f = e.target.files[0];
            if (f) { const r = new FileReader(); r.onload = ev => onChange(ev.target.result); r.readAsDataURL(f); }
          }}
        />
      </div>
    </div>
  );
};

const SectionHeader = ({ icon, title, step, total }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
    <div style={{
      width: 40, height: 40, background: ORANGE, borderRadius: 12,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 18, boxShadow: "0 2px 8px rgba(245,124,32,.3)", flexShrink: 0,
    }}>{icon}</div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 15, fontWeight: 800, color: DARK }}>{title}</div>
      <div style={{ fontSize: 11, color: GRAY_TEXT }}>الخطوة {step} من {total}</div>
    </div>
  </div>
);

// ── constants ──────────────────────────────
const STEPS = [
  { id: 1, icon: "👦", title: "معلومات الطفل" },
  { id: 2, icon: "💫", title: "شخصية الطفل" },
  { id: 3, icon: "🗺️", title: "مغامرة القصة" },
  { id: 4, icon: "👥", title: "الشخصيات المضافة" },
  { id: 5, icon: "🌱", title: "الرسالة التربوية" },
  { id: 6, icon: "📋", title: "بيانات ولي الأمر" },
];

const TRAITS     = ["شجاع", "فضولي", "مرح", "هادئ", "مبدع", "محب للمغامرة", "ذكي", "عطوف"];
const ADVENTURES = ["🚀 فضاء وكواكب", "🌊 أعماق البحار", "🏰 قصور وأميرات", "🦁 غابة وحيوانات", "⚡ أبطال خارقون", "✏️ أخرى"];
const VALUES     = ["💪 الثقة بالنفس", "🤝 التعاون", "📖 حب القراءة", "🌍 حماية البيئة", "❤️ احترام الآخرين", "✏️ رسالة خاصة"];

const errStyle = { fontSize: 11, color: "#D93025", marginTop: 4 };

// ── MAIN COMPONENT ─────────────────────────
export default function StoryForm() {
  const [step, setStep]       = useState(0);
  const [done, setDone]       = useState(false);
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState("");
  const [errors, setErrors]   = useState({});

  const [form, setForm] = useState({
    childName: "", nickName: "", age: "", gender: "",
    photoMain: "", photoExtra: "",
    hobbies: "", traits: [],
    adventure: [], adventureOther: "",
    char1Name: "", char1Rel: "", char1Photo: "",
    char2Name: "", char2Rel: "", char2Photo: "",
    pet: "",
    value: [], customValue: "",
    parentName: "", phone: "", email: "", city: "",
  });

  const set = key => val => setForm(f => ({ ...f, [key]: val }));

  const validate = s => {
    const e = {};
    if (s === 1) {
      if (!form.childName.trim()) e.childName = "هذا الحقل مطلوب";
      if (!form.age.trim())       e.age       = "هذا الحقل مطلوب";
      if (!form.gender)           e.gender    = "يرجى الاختيار";
      if (!form.photoMain)        e.photoMain = "يرجى رفع صورة الطفل";
    }
    if (s === 2) {
      if (!form.hobbies.trim())     e.hobbies = "هذا الحقل مطلوب";
      if (form.traits.length === 0) e.traits  = "اختر صفة واحدة على الأقل";
    }
    if (s === 3) {
      if (form.adventure.length === 0) e.adventure = "اختر نوع مغامرة واحد على الأقل";
    }
    if (s === 5) {
      if (form.value.length === 0) e.value = "اختر قيمة واحدة على الأقل";
    }
    if (s === 6) {
      if (!form.parentName.trim()) e.parentName = "هذا الحقل مطلوب";
      if (!form.phone.trim())      e.phone      = "هذا الحقل مطلوب";
    }
    return e;
  };

  const next = () => {
    const e = validate(step);
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    if (step === 6) { handleSubmit(); return; }
    setStep(s => s + 1);
    window.scrollTo(0, 0);
  };

  const back = () => { setErrors({}); setStep(s => s - 1); window.scrollTo(0, 0); };

  const buildPayload = () => ({
    childName: form.childName,
    nickName: form.nickName,
    age: form.age,
    gender: form.gender,
    hobbies: form.hobbies,
    traits: form.traits.join("، "),
    adventure: form.adventure.join("، "),
    adventureOther: form.adventureOther,
    char1: form.char1Name ? `${form.char1Name} (${form.char1Rel || "—"})` : "",
    char2: form.char2Name ? `${form.char2Name} (${form.char2Rel || "—"})` : "",
    pet: form.pet,
    value: form.value.join("، "),
    customValue: form.customValue,
    parentName: form.parentName,
    phone: form.phone,
    email: form.email,
    city: form.city,
    photoMain: form.photoMain ? "yes" : "",
    photoExtra: form.photoExtra ? "yes" : "",
    char1Photo: form.char1Photo ? "yes" : "",
    char2Photo: form.char2Photo ? "yes" : "",
  });

  const handleSubmit = async () => {
    setSending(true);
    setSendErr("");
    try {
      if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("PASTE_YOUR")) {
        console.warn("⚠️ Google Script URL غير محدد — البيانات لم تُرسل فعليًا");
        await new Promise(r => setTimeout(r, 700));
        setDone(true);
        return;
      }
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(buildPayload()),
      });
      setDone(true);
    } catch (err) {
      setSendErr("حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.");
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const resetForm = () => {
    setStep(0); setDone(false);
    setForm({
      childName: "", nickName: "", age: "", gender: "",
      photoMain: "", photoExtra: "",
      hobbies: "", traits: [],
      adventure: [], adventureOther: "",
      char1Name: "", char1Rel: "", char1Photo: "",
      char2Name: "", char2Rel: "", char2Photo: "",
      pet: "",
      value: [], customValue: "",
      parentName: "", phone: "", email: "", city: "",
    });
  };

  const progress = step === 0 ? 0 : Math.round((step / 6) * 100);

  // ── WELCOME SCREEN ──
  if (step === 0) return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg, ${ORANGE} 0%, ${ORANGE_LIGHT} 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{
        width: 96, height: 96, background: WHITE, borderRadius: 24,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 20, boxShadow: "0 8px 30px rgba(0,0,0,.2)", overflow: "hidden",
      }}>
        <img src="/logo.png" alt="Clip-Z" style={{ width: 72, height: 72, objectFit: "contain" }} />
      </div>
      <h1 style={{ fontSize: 23, fontWeight: 900, color: WHITE, textAlign: "center", lineHeight: 1.4, marginBottom: 10 }}>
        استمارة إنشاء قصة طفلك
      </h1>
      <p style={{ fontSize: 13.5, color: "rgba(255,255,255,.85)", textAlign: "center", lineHeight: 1.9, marginBottom: 30, maxWidth: 310 }}>
        ساعدنا في التعرف على بطل قصتنا الصغير<br />لنصنع له مغامرة لا تُنسى ✨
      </p>
      <div style={{ background: "rgba(255,255,255,.15)", borderRadius: 16, padding: "14px 18px", marginBottom: 30, width: "100%", maxWidth: 340 }}>
        {["✅ ٦ أقسام سريعة وسهلة", "📷 رفع صور الطفل والشخصيات", "📩 إرسال تلقائي فور الانتهاء"].map(t => (
          <div key={t} style={{ color: WHITE, fontSize: 13, padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,.12)" }}>{t}</div>
        ))}
      </div>
      <button onClick={() => setStep(1)} style={{
        background: WHITE, color: ORANGE, border: "none", borderRadius: 50,
        padding: "14px 0", fontSize: 16, fontWeight: 800, cursor: "pointer",
        width: "100%", maxWidth: 340, boxShadow: "0 4px 20px rgba(0,0,0,.2)",
      }}>ابدأ الآن 🚀</button>
      <p style={{ fontSize: 11, color: "rgba(255,255,255,.55)", marginTop: 18, textAlign: "center" }}>
        "كل طفل يستحق أن يكون بطل حكايته." 🎈<br />
        <span style={{ fontSize: 10, opacity: .8 }}>Clip-Z Studio</span>
      </p>
    </div>
  );

  // ── DONE SCREEN ──
  if (done) return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg, ${ORANGE} 0%, ${ORANGE_LIGHT} 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center" }}>
      <div style={{ fontSize: 80, marginBottom: 14 }}>🎉</div>
      <h2 style={{ fontSize: 22, fontWeight: 900, color: WHITE, marginBottom: 10 }}>تم الإرسال بنجاح!</h2>
      <p style={{ fontSize: 14, color: "rgba(255,255,255,.85)", lineHeight: 1.9, marginBottom: 30 }}>
        شكراً لك! وصلنا طلبك<br />وسنتواصل معك قريباً ✨
      </p>
      <div style={{ background: "rgba(255,255,255,.15)", borderRadius: 14, padding: "14px 20px", marginBottom: 28, maxWidth: 320, width: "100%" }}>
        <div style={{ color: WHITE, fontSize: 13 }}>📋 ملخص الطلب</div>
        <div style={{ color: "rgba(255,255,255,.8)", fontSize: 12, marginTop: 8, lineHeight: 2 }}>
          الطفل: <strong style={{ color: WHITE }}>{form.childName}</strong><br />
          العمر: <strong style={{ color: WHITE }}>{form.age}</strong><br />
          المغامرة: <strong style={{ color: WHITE }}>{form.adventure.join("، ")}</strong>
        </div>
      </div>
      <button onClick={resetForm} style={{
        background: WHITE, color: ORANGE, border: "none", borderRadius: 50,
        padding: "13px 36px", fontSize: 15, fontWeight: 800, cursor: "pointer",
      }}>استمارة جديدة</button>
    </div>
  );

  const cur = STEPS[step - 1];

  return (
    <div style={{ minHeight: "100vh", background: GRAY_LIGHT, direction: "rtl" }}>

      {/* TOP BAR */}
      <div style={{ background: ORANGE, padding: "14px 16px 10px", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 12px rgba(0,0,0,.15)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{ width: 36, height: 36, background: WHITE, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden" }}>
            <img src="/logo.png" alt="" style={{ width: 26, height: 26, objectFit: "contain" }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: WHITE }}>استمارة قصة طفلك</div>
            <div style={{ fontSize: 10.5, color: "rgba(255,255,255,.75)" }}>الخطوة {step} من 6 — {cur.title}</div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, background: "rgba(255,255,255,.2)", borderRadius: 20, padding: "3px 10px" }}>{progress}%</div>
        </div>
        <div style={{ height: 5, background: "rgba(255,255,255,.25)", borderRadius: 10, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: WHITE, borderRadius: 10, transition: "width .4s ease" }} />
        </div>
        <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 8 }}>
          {STEPS.map((s, i) => (
            <div key={s.id} style={{ width: i + 1 === step ? 20 : 7, height: 7, borderRadius: 4, background: i + 1 <= step ? WHITE : "rgba(255,255,255,.3)", transition: "all .3s" }} />
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: "20px 16px 120px", maxWidth: 500, margin: "0 auto" }}>
        <div style={{ background: WHITE, borderRadius: 18, padding: "20px 16px", boxShadow: "0 2px 16px rgba(0,0,0,.07)" }}>
          <SectionHeader icon={cur.icon} title={cur.title} step={step} total={6} />

          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <PhotoUpload label="صورة الطفل" hint="ارفع صورة واضحة لرسم شخصيته" req={true} value={form.photoMain} onChange={set("photoMain")} />
              {errors.photoMain && <div style={errStyle}>{errors.photoMain}</div>}

              <PhotoUpload label="صورة إضافية" hint="زاوية مختلفة للمزيد من الدقة" req={false} value={form.photoExtra} onChange={set("photoExtra")} />

              <div>
                <Label req={true}>اسم الطفل الكامل</Label>
                <Input value={form.childName} onChange={set("childName")} placeholder="الاسم الذي سيظهر في القصة" />
                {errors.childName && <div style={errStyle}>{errors.childName}</div>}
              </div>
              <div>
                <Label req={false}>الاسم المُفضَّل في القصة</Label>
                <Input value={form.nickName} onChange={set("nickName")} placeholder="لو بتحب ينادوه باسم تاني..." />
              </div>
              <div>
                <Label req={true}>العمر</Label>
                <Input value={form.age} onChange={set("age")} placeholder="مثال: ٥ سنوات" />
                {errors.age && <div style={errStyle}>{errors.age}</div>}
              </div>
              <div>
                <Label req={true}>الجنس</Label>
                <RadioGroup options={["ولد", "بنت"]} value={form.gender} onChange={set("gender")} />
                {errors.gender && <div style={errStyle}>{errors.gender}</div>}
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <Label req={true}>الهوايات والاهتمامات</Label>
                <Input value={form.hobbies} onChange={set("hobbies")} placeholder="مثال: الرسم، كرة القدم، الطبخ..." />
                {errors.hobbies && <div style={errStyle}>{errors.hobbies}</div>}
              </div>
              <div>
                <Label req={true}>صفات شخصية الطفل</Label>
                <CheckGrid options={TRAITS} selected={form.traits} onChange={set("traits")} cols={2} />
                {errors.traits && <div style={errStyle}>{errors.traits}</div>}
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <Label req={true}>نوع المغامرة</Label>
                <CheckGrid options={ADVENTURES} selected={form.adventure} onChange={set("adventure")} cols={2} />
                {errors.adventure && <div style={errStyle}>{errors.adventure}</div>}
              </div>
              <div>
                <Label req={false}>طلب خاص أو تفاصيل إضافية</Label>
                <Textarea value={form.adventureOther} onChange={set("adventureOther")} placeholder="أي تفاصيل تريد إضافتها..." rows={2} />
              </div>
            </div>
          )}

          {step === 4 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ background: ORANGE_PALE, borderRadius: 12, padding: "10px 14px", fontSize: 12, color: "#6B4226", lineHeight: 1.7 }}>
                💡 يمكنك إضافة شخصيات من حياة طفلك كالأخ أو الصديق أو الجدة.
              </div>

              <div style={{ borderBottom: `1.5px dashed ${GRAY_MID}`, paddingBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: ORANGE, marginBottom: 10 }}>الشخصية الأولى <Badge type="opt" /></div>
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ width: 85, flexShrink: 0 }}>
                    <PhotoUpload value={form.char1Photo} onChange={set("char1Photo")} />
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                    <Input value={form.char1Name} onChange={set("char1Name")} placeholder="اسم الشخصية" />
                    <Input value={form.char1Rel}  onChange={set("char1Rel")}  placeholder="علاقتها بالطفل" />
                  </div>
                </div>
              </div>

              <div style={{ borderBottom: `1.5px dashed ${GRAY_MID}`, paddingBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: ORANGE, marginBottom: 10 }}>الشخصية الثانية <Badge type="opt" /></div>
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ width: 85, flexShrink: 0 }}>
                    <PhotoUpload value={form.char2Photo} onChange={set("char2Photo")} />
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                    <Input value={form.char2Name} onChange={set("char2Name")} placeholder="اسم الشخصية" />
                    <Input value={form.char2Rel}  onChange={set("char2Rel")}  placeholder="علاقتها بالطفل" />
                  </div>
                </div>
              </div>

              <div>
                <Label req={false}>حيوان أليف أو رفيق خيالي</Label>
                <Input value={form.pet} onChange={set("pet")} placeholder="مثال: كلب صغير اسمه بُشرى" />
              </div>
            </div>
          )}

          {step === 5 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <Label req={true}>ما القيمة التي تودّها في القصة؟</Label>
                <CheckGrid options={VALUES} selected={form.value} onChange={set("value")} cols={2} />
                {errors.value && <div style={errStyle}>{errors.value}</div>}
              </div>
              {form.value.includes("✏️ رسالة خاصة") && (
                <div>
                  <Label req={false}>اكتب رسالتك الخاصة</Label>
                  <Textarea value={form.customValue} onChange={set("customValue")} placeholder="اكتب القيمة التي تريدها..." rows={2} />
                </div>
              )}
            </div>
          )}

          {step === 6 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <Label req={true}>الاسم الكامل</Label>
                <Input value={form.parentName} onChange={set("parentName")} />
                {errors.parentName && <div style={errStyle}>{errors.parentName}</div>}
              </div>
              <div>
                <Label req={true}>رقم الجوال / واتساب</Label>
                <Input value={form.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" type="tel" />
                {errors.phone && <div style={errStyle}>{errors.phone}</div>}
              </div>
              <div>
                <Label req={false}>البريد الإلكتروني</Label>
                <Input value={form.email} onChange={set("email")} placeholder="example@email.com" type="email" />
              </div>
              <div>
                <Label req={false}>المدينة / الدولة</Label>
                <Input value={form.city} onChange={set("city")} placeholder="مثال: بورسعيد، مصر..." />
              </div>

              <div style={{ background: ORANGE_PALE, border: `1.5px solid rgba(245,124,32,.25)`, borderRadius: 12, padding: "12px 14px" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: ORANGE, marginBottom: 8 }}>📋 مراجعة سريعة</div>
                {[
                  ["الطفل", form.childName],
                  ["العمر", form.age],
                  ["الجنس", form.gender],
                  ["الهوايات", form.hobbies],
                  ["المغامرة", form.adventure.join("، ")],
                  ["القيمة", form.value.join("، ")],
                ].map(([k, v]) => v && (
                  <div key={k} style={{ display: "flex", gap: 8, fontSize: 12, padding: "3px 0", borderBottom: `1px solid rgba(245,124,32,.1)` }}>
                    <span style={{ color: GRAY_TEXT, minWidth: 70 }}>{k}:</span>
                    <span style={{ color: DARK, fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>

              {sendErr && (
                <div style={{ background: "#FFEAEA", border: "1.5px solid #D93025", borderRadius: 10, padding: "10px 14px", fontSize: 12, color: "#D93025" }}>
                  ⚠️ {sendErr}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM BUTTONS */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: WHITE, padding: "12px 16px", boxShadow: "0 -2px 16px rgba(0,0,0,.1)", display: "flex", gap: 10, maxWidth: 500, margin: "0 auto" }}>
        {step > 1 && (
          <button onClick={back} style={{
            flex: 1, padding: "13px 0", background: GRAY_LIGHT,
            border: `1.5px solid ${GRAY_MID}`, borderRadius: 50,
            fontSize: 14, fontWeight: 700, color: "#555", cursor: "pointer",
          }}>← السابق</button>
        )}
        <button onClick={next} disabled={sending} style={{
          flex: 2, padding: "13px 0",
          background: step === 6 ? (sending ? "#aaa" : "#2196F3") : ORANGE,
          border: "none", borderRadius: 50, fontSize: 15, fontWeight: 800,
          color: WHITE, cursor: sending ? "not-allowed" : "pointer",
          boxShadow: `0 4px 14px rgba(${step === 6 ? "33,150,243" : "245,124,32"},.35)`,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          opacity: sending ? 0.8 : 1,
        }}>
          {step === 6
            ? (sending ? <><span>جاري الإرسال...</span><span>⏳</span></> : <><span>إرسال الطلب</span><span>📩</span></>)
            : <><span>التالي</span><span>→</span></>}
        </button>
      </div>
    </div>
  );
}
