import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { MihrabEmblem } from "@/components/MihrabEmblem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createProject, deleteProject, listProjects, type ProjectRow } from "@/lib/db";
import { toast } from "sonner";
import {
  Compass,
  GitBranch,
  MessageSquareQuote,
  Scale,
  FileText,
  ArrowLeft,
  Quote,
  BookOpen,
} from "lucide-react";
import { ConceptTerm } from "@/components/ConceptTerm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "محراب التحليل — التحليل التداولي المقارن للخطاب الحجاجي" },
      {
        name: "description",
        content:
          "منصة بحثية متخصصة في التحليل التداولي المقارن للخطاب الحجاجي: نظرية الأفعال الكلامية، السلالم الحجاجية، ومبدأ التعاون.",
      },
      { property: "og:title", content: "محراب التحليل" },
      {
        property: "og:description",
        content:
          "منصة تكشف ميكانيزمات القصد الحجاجي عبر الأفعال الكلامية والسلالم الحجاجية ومبدأ التعاون.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<ProjectRow[] | null>(null);
  const [title, setTitle] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    listProjects()
      .then(setProjects)
      .catch((e) => {
        console.error(e);
        setProjects([]);
        toast.error("تعذّر تحميل المشاريع");
      });
  }, []);

  const handleCreate = async () => {
    setCreating(true);
    try {
      const p = await createProject(title.trim() || "مشروع تحليلي جديد");
      navigate({ to: "/project/$id", params: { id: p.id } });
    } catch (e) {
      toast.error("تعذّر إنشاء المشروع");
      console.error(e);
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("حذف هذا المشروع نهائياً؟")) return;
    try {
      await deleteProject(id);
      setProjects((prev) => prev?.filter((p) => p.id !== id) ?? []);
      toast.success("تم الحذف");
    } catch {
      toast.error("تعذّر الحذف");
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />

      {/* HERO */}
      <section className="relative overflow-hidden hero-gradient">
        <div className="absolute inset-0 pattern-geometric opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28 grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div>
            <div className="ornament inline-block text-accent text-sm ui-text mb-4">
              تداوليات · حجاج · مقارنة
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary leading-[1.15]">
              مِحرابُ التحليل
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-2xl leading-loose">
              منصةٌ بحثيةٌ متخصصةٌ في{" "}
              <span className="text-accent font-semibold">التحليل التداولي المقارن للخطاب</span>.
              نَدمج <em>نظرية الأفعال الكلامية</em>، و<em>السلالم الحجاجية</em>، و
              <em>مبدأ التعاون</em> لكشف ميكانيزمات القصد الحجاجي في النصوص.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                onClick={() => scrollTo("start")}
                size="lg"
                className="glow-button bg-accent hover:bg-accent/90 text-accent-foreground ui-text px-8 h-12 text-base"
              >
                ابدأ التحليل
                <ArrowLeft className="rtl:rotate-180" />
              </Button>
              <Button
                onClick={() => scrollTo("methodology")}
                size="lg"
                variant="outline"
                className="ui-text h-12 border-primary/30 hover:bg-primary/5"
              >
                المنهجية التحليلية
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-3 flex-wrap text-xs ui-text">
              <ConceptTerm layer="speech_act" variant="chip" />
              <ConceptTerm layer="argumentation" variant="chip" />
              <ConceptTerm layer="implicature" variant="chip" />
              <span className="text-muted-foreground">· مقارنة تلقائية</span>
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="absolute -inset-8 rounded-full bg-gilt/10 blur-3xl pointer-events-none" />
            <div className="relative animate-float">
              <MihrabEmblem size={320} spin />
            </div>
          </div>
        </div>
        <div className="gilt-divider" />
      </section>

      {/* METHODOLOGY — 4 PILLARS */}
      <section id="methodology" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center mb-12">
          <div className="ornament inline-block text-accent text-sm ui-text mb-3">
            الإطار النظري
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            المنهجيةُ التحليلية
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            أربعةُ أعمدةٍ تداوليةٍ نستندُ إليها في كشف بنية الحجاج وقصد المتكلم.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <PillarCard
            n="١"
            icon={<Compass className="size-6" />}
            title="التحليل التداولي"
            desc="دراسة المعنى في سياقه: المقام، المتكلم، المتلقي، والقصد المضمر وراء التلفظ."
          />
          <PillarCard
            n="٢"
            icon={<GitBranch className="size-6" />}
            title="الخطاب الحجاجي"
            desc="تحليلٌ بنيويٌّ للحجج: الدعاوى، المسوّغات، الروابط، والاستراتيجيات الإقناعية."
          />
          <PillarCard
            n="٣"
            icon={<MessageSquareQuote className="size-6" />}
            title="نظرية الأفعال الكلامية"
            desc="تحويلُ الملفوظات إلى أفعالٍ إنجازية: تقريرية، توجيهية، تعبيرية، وإعلانية."
          />
          <PillarCard
            n="٤"
            icon={<Scale className="size-6" />}
            title="السلالم الحجاجية والتعاون"
            desc="تراتبيةُ الحجج وفق قوّتها، وقواعدُ غرايس التعاونية: الكَمّ، الكيف، العلاقة، الأسلوب."
          />
        </div>
      </section>

      {/* START — project creation */}
      <section id="start" className="bg-card/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-[1fr_1fr] gap-10 items-start">
          <div>
            <div className="ornament inline-block text-accent text-sm ui-text mb-3">
              ابدأ مشروعك
            </div>
            <h2 className="text-3xl font-bold text-primary mb-4">
              مشروعٌ تحليليٌّ جديد
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              ابدأ بنصٍّ واحد، ثم أَضِف نصوصاً جديدةً كلّما احتجت. تُفعَّل المقارنة التلقائية
              بمجرّد وجود نصَّين أو أكثر — مع تحليل الأفعال الكلامية، والسلالم الحجاجية،
              والاستلزام، وقراءة السياق.
            </p>
            <div className="glass-card p-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  dir="rtl"
                  placeholder="عنوان المشروع (اختياري)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="flex-1 bg-background ui-text h-11"
                  onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                />
                <Button
                  onClick={handleCreate}
                  disabled={creating}
                  className="glow-button bg-accent hover:bg-accent/90 text-accent-foreground ui-text h-11"
                >
                  {creating ? "جارٍ الإنشاء…" : "ابدأ التحليل"}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-3 ui-text">
                يُحفظ المشروع تلقائياً في هذا المتصفّح. لا حاجةَ لتسجيلِ دخول.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary mb-4">مشاريعي السابقة</h3>
            {projects === null ? (
              <p className="text-muted-foreground ui-text">جارٍ التحميل…</p>
            ) : projects.length === 0 ? (
              <div className="academic-card p-6 text-muted-foreground ui-text">
                لا توجد مشاريع بعد. أنشئ أوّل مشروعٍ لك من الجانب.
              </div>
            ) : (
              <ul className="space-y-3 max-h-[420px] overflow-y-auto pl-1">
                {projects.map((p) => (
                  <li
                    key={p.id}
                    className="academic-card p-4 flex items-center justify-between gap-4 hover:border-accent/40 transition-colors"
                  >
                    <Link
                      to="/project/$id"
                      params={{ id: p.id }}
                      className="flex-1 hover:text-accent transition-colors"
                    >
                      <div className="font-bold">{p.title}</div>
                      <div className="text-xs text-muted-foreground ui-text mt-1">
                        آخر تحديث: {new Date(p.updated_at).toLocaleString("ar")}
                      </div>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(p.id)}
                      className="text-destructive hover:text-destructive ui-text"
                    >
                      حذف
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* REPORTS & ARTICLES */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center mb-12">
          <div className="ornament inline-block text-accent text-sm ui-text mb-3">
            المكتبة البحثية
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            تقاريرُ ومقالات
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8">
          {/* Spotlight report */}
          <article className="glass-card overflow-hidden group">
            <div className="relative h-72 hero-gradient overflow-hidden">
              <div className="absolute inset-0 pattern-geometric opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <MihrabEmblem size={180} className="opacity-90" />
              </div>
              <div className="absolute top-4 right-4 ui-text text-xs px-3 py-1 rounded-full bg-primary text-primary-foreground">
                تقرير مميّز
              </div>
              <div className="absolute bottom-4 left-4 ui-text text-xs px-3 py-1 rounded-full bg-gilt/90 text-primary font-semibold">
                دراسة مقارنة
              </div>
            </div>
            <div className="p-7">
              <h3 className="text-2xl font-bold text-primary mb-3">
                البنيةُ الحجاجيةُ في الخطاب السياسي العربي المعاصر
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-5">
                تقريرٌ تطبيقيٌّ يُقارنُ بين خطاباتٍ سياسيةٍ متعدّدة، يكشفُ توزُّعَ الأفعال
                الكلامية، ويرسمُ السلالم الحجاجيةَ السائدة، ويُحلّلُ المُستلزماتِ الحواريةَ
                ضمن سياقاتها التاريخية.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground ui-text">
                  <FileText className="size-4" />
                  <span>تقرير Word كامل</span>
                  <span>·</span>
                  <span>قابل للتحميل</span>
                </div>
                <Link
                  to="/"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("start");
                  }}
                  className="ui-text text-sm text-accent font-semibold hover:underline inline-flex items-center gap-1"
                >
                  اطلع وحلّل <ArrowLeft className="size-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </article>

          {/* Blog grid */}
          <div className="grid gap-5">
            {ARTICLES.map((a) => (
              <article
                key={a.title}
                className="academic-card p-5 hover-scale hover:border-accent/40 cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 size-12 rounded-lg bg-primary/5 border border-gilt/30 flex items-center justify-center text-accent">
                    <BookOpen className="size-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[11px] ui-text text-muted-foreground mb-1">
                      {a.tag}
                    </div>
                    <h4 className="font-bold text-primary group-hover:text-accent transition-colors leading-snug">
                      {a.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {a.excerpt}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ANALYSTS COMMUNITY */}
      <section className="bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 pattern-geometric opacity-[0.06]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="text-center mb-12">
            <div className="inline-block text-gilt text-sm ui-text mb-3">
              ─── مجتمعُ المحلّلين ───
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">
              رؤى من خبراء التداوليات والحجاج
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {QUOTES.map((q) => (
              <figure
                key={q.author}
                className="rounded-xl p-6 bg-white/5 backdrop-blur-sm border border-gilt/20 hover:border-gilt/50 transition-colors"
              >
                <Quote className="size-8 text-gilt mb-3 -scale-x-100" />
                <blockquote className="leading-loose text-primary-foreground/90">
                  «{q.text}»
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-white/10">
                  <div className="font-bold">{q.author}</div>
                  <div className="text-xs ui-text text-gilt/90 mt-0.5">{q.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-card/60">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MihrabEmblem size={36} />
            <div>
              <div className="font-bold text-primary">محراب التحليل</div>
              <div className="text-xs text-muted-foreground ui-text">
                التحليل التداولي المقارن للخطاب الحجاجي
              </div>
            </div>
          </div>
          <div className="text-xs text-muted-foreground ui-text">
            © {new Date().getFullYear()} منصة بحثية — نتائج تقريبية بمساعدة الذكاء الاصطناعي.
          </div>
        </div>
      </footer>
    </div>
  );
}

function PillarCard({
  n,
  icon,
  title,
  desc,
}: {
  n: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="glass-card p-6 group hover:-translate-y-1 transition-transform duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="size-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center group-hover:bg-accent transition-colors">
          {icon}
        </div>
        <span className="font-serif-arabic text-3xl text-gilt font-bold">{n}</span>
      </div>
      <h3 className="text-lg font-bold text-primary mb-2 leading-snug">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}

const ARTICLES = [
  {
    tag: "تداوليات",
    title: "حدودُ الحرفية ومنطقُ الاستلزام عند بول غرايس",
    excerpt:
      "قراءةٌ تطبيقيةٌ لقواعد التعاون الأربع وكيفية كشف المعنى الضمنيّ في الخطاب السياسي.",
  },
  {
    tag: "حجاج",
    title: "السلالم الحجاجيةُ بين أنسكومبر وديكرو",
    excerpt:
      "كيف تَترتَّبُ الحُججُ وفقَ قوّتها الإقناعية، ومتى يَنقلِبُ الترتيبُ لصالح المحاجَج؟",
  },
  {
    tag: "أفعال كلامية",
    title: "تصنيفُ سيرل للإنجازيات في النصوص التاريخية",
    excerpt:
      "تطبيقُ الفئاتِ الخمس على نصوصٍ من التراث السياسي العربي مع نتائج إحصائية مقارنة.",
  },
];

const QUOTES = [
  {
    text:
      "إنّ ما يَقولُه المتكلمُ شيء، وما يَقصدُ قولَه شيءٌ آخر. وفي الفجوة بينهما يَسكنُ التحليل التداولي.",
    author: "هربرت بول غرايس",
    role: "فيلسوف اللغة",
  },
  {
    text:
      "السلّمُ الحجاجيُّ ليس ترتيباً للأقوال، بل ترتيبٌ للقوّة الإقناعية التي تُوجِّه المتلقي نحو نتيجةٍ بعينها.",
    author: "أوسوالد ديكرو",
    role: "لساني تداوليّ",
  },
  {
    text:
      "أن تَتكلَّمَ هو أن تَفعل. كلُّ ملفوظٍ هو إنجازٌ يُغيِّرُ شيئاً في عالم المتحاورَين.",
    author: "جون لانغشو أوستن",
    role: "مؤسِّس نظرية الأفعال الكلامية",
  },
];
