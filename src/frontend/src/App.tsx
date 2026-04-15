import { PoseCard } from "@/components/PoseCard";
import { VideoCard } from "@/components/VideoCard";
import { WatermarkImage } from "@/components/WatermarkImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Camera,
  ChevronRight,
  Flame,
  Heart,
  Image,
  Menu,
  Search,
  Sparkles,
  Star,
  Video,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

// Sample image data using generated assets
const CATEGORY_IMAGES: Record<string, string> = {
  wedding: "/assets/generated/pose-wedding-hero.dim_800x600.jpg",
  engagement: "/assets/generated/pose-engagement.dim_400x500.jpg",
  insta: "/assets/generated/pose-insta.dim_400x500.jpg",
  couple: "/assets/generated/pose-couple.dim_400x500.jpg",
  snap: "/assets/generated/pose-insta.dim_400x500.jpg",
  birthday: "/assets/generated/pose-engagement.dim_400x500.jpg",
  romantic: "/assets/generated/pose-couple.dim_400x500.jpg",
};

const CATEGORIES = [
  {
    id: "wedding",
    label: "Wedding",
    icon: "💍",
    color: "from-rose-400 to-pink-600",
    desc: "50 poses",
  },
  {
    id: "engagement",
    label: "Engagement",
    icon: "💎",
    color: "from-pink-400 to-fuchsia-600",
    desc: "50 poses",
  },
  {
    id: "snap",
    label: "Snap",
    icon: "📸",
    color: "from-amber-400 to-orange-500",
    desc: "50 poses",
  },
  {
    id: "insta",
    label: "Instagram",
    icon: "✨",
    color: "from-purple-400 to-pink-500",
    desc: "50 poses",
  },
  {
    id: "birthday",
    label: "Birthday",
    icon: "🎂",
    color: "from-yellow-400 to-orange-400",
    desc: "50 poses",
  },
  {
    id: "couple",
    label: "Couple",
    icon: "💑",
    color: "from-red-400 to-rose-600",
    desc: "50 poses",
  },
  {
    id: "romantic",
    label: "Romantic",
    icon: "🌹",
    color: "from-rose-500 to-pink-700",
    desc: "50 poses",
  },
];

const GALLERY_POSES = [
  {
    image: CATEGORY_IMAGES.wedding,
    title: "Royal Wedding Pose",
    category: "Wedding",
    tags: ["bridal", "royal"],
  },
  {
    image: CATEGORY_IMAGES.engagement,
    title: "Garden Engagement",
    category: "Engagement",
    tags: ["garden", "romance"],
  },
  {
    image: CATEGORY_IMAGES.couple,
    title: "Fairy Lights Couple",
    category: "Couple",
    tags: ["couple", "dreamy"],
  },
  {
    image: CATEGORY_IMAGES.insta,
    title: "Neon Street Style",
    category: "Instagram",
    tags: ["street", "neon"],
  },
  {
    image: CATEGORY_IMAGES.romantic,
    title: "Moonlight Romance",
    category: "Romantic",
    tags: ["romantic", "moon"],
  },
  {
    image: CATEGORY_IMAGES.birthday,
    title: "Birthday Glam",
    category: "Birthday",
    tags: ["birthday", "glam"],
  },
];

const VIDEO_TEMPLATES = [
  {
    thumbnail: "/assets/generated/video-prewedding.dim_400x300.jpg",
    title: "Rajasthan Palace Reel",
    style: "Drone Cinematic",
    duration: "0:45",
    rating: 4.9,
    isPremium: false,
  },
  {
    thumbnail: "/assets/generated/pose-wedding-hero.dim_800x600.jpg",
    title: "Bollywood Romance",
    style: "Slow Motion",
    duration: "1:00",
    rating: 4.8,
    isPremium: false,
  },
  {
    thumbnail: "/assets/generated/pose-couple.dim_400x500.jpg",
    title: "Beach Sunset Reel",
    style: "Golden Hour",
    duration: "0:30",
    rating: 4.7,
    isPremium: true,
  },
  {
    thumbnail: "/assets/generated/pose-engagement.dim_400x500.jpg",
    title: "Garden Love Story",
    style: "Cinematic",
    duration: "1:15",
    rating: 4.9,
    isPremium: false,
  },
];

const TRENDING_PROMPTS = [
  "Bride in red lehenga, Mughal arch background, golden hour",
  "Couple at Taj Mahal, sunset silhouette, romantic",
  "Groom on white horse, Rajasthani wedding procession",
  "Sisters in matching pink sarees, temple steps pose",
  "Engagement ring close-up, bokeh rose garden",
  "Pre-wedding couple, rain dance, vibrant colors",
];

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeSection, setActiveSection] = useState<
    "home" | "generator" | "gallery" | "studio"
  >("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    // Simulate generation (cycles through sample images)
    setTimeout(() => {
      const imgs = Object.values(CATEGORY_IMAGES);
      setGeneratedImage(imgs[Math.floor(Math.random() * imgs.length)]);
      setIsGenerating(false);
    }, 2000);
  };

  const loadTrendingPrompt = (p: string) => {
    setPrompt(p);
    setActiveSection("generator");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background: "var(--cream, #FFF8F0)",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(12px)",
          borderColor: "rgba(255,20,147,0.15)",
          boxShadow: "0 2px 20px rgba(255,20,147,0.08)",
        }}
        data-ocid="header"
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2" data-ocid="header.logo">
            <img
              src="/assets/generated/poseify-logo-transparent.dim_120x120.png"
              alt="Poseify AI"
              className="w-9 h-9 rounded-xl object-cover"
            />
            <div>
              <span className="text-xl font-black font-display pink-gradient-text">
                Poseify
              </span>
              <span className="text-xl font-black font-display gold-gradient-text ml-1">
                AI
              </span>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: "home", label: "Home", icon: <Sparkles size={14} /> },
              { id: "generator", label: "Generator", icon: <Zap size={14} /> },
              { id: "gallery", label: "Gallery", icon: <Image size={14} /> },
              { id: "studio", label: "Studio", icon: <Video size={14} /> },
            ].map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() =>
                  setActiveSection(item.id as typeof activeSection)
                }
                data-ocid={`nav.${item.id}`}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-smooth ${
                  activeSection === item.id
                    ? "text-white"
                    : "text-foreground hover:bg-pink-50"
                }`}
                style={
                  activeSection === item.id
                    ? {
                        background: "linear-gradient(135deg, #FF1493, #FF69B4)",
                      }
                    : {}
                }
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-ocid="header.mobile_menu_toggle"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-t px-4 py-3 flex flex-col gap-1"
            style={{ borderColor: "rgba(255,20,147,0.1)" }}
          >
            {[
              { id: "home", label: "Home" },
              { id: "generator", label: "Generator" },
              { id: "gallery", label: "Gallery" },
              { id: "studio", label: "Studio" },
            ].map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id as typeof activeSection);
                  setMobileMenuOpen(false);
                }}
                data-ocid={`mobile_nav.${item.id}`}
                className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-smooth ${
                  activeSection === item.id ? "text-white" : "text-foreground"
                }`}
                style={
                  activeSection === item.id
                    ? {
                        background: "linear-gradient(135deg, #FF1493, #FF69B4)",
                      }
                    : {}
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* ──────────── HOME ──────────── */}
        {activeSection === "home" && (
          <>
            {/* Hero Section */}
            <section
              className="relative overflow-hidden py-16 md:py-24"
              data-ocid="hero.section"
              style={{
                background:
                  "linear-gradient(135deg, #FFF0F8 0%, #FFF8F0 50%, #FFFAF0 100%)",
              }}
            >
              {/* Decorative blobs */}
              <div
                className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
                style={{
                  background: "#FF1493",
                  transform: "translate(-40%, -40%)",
                }}
              />
              <div
                className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none"
                style={{
                  background: "#FFD700",
                  transform: "translate(30%, 30%)",
                }}
              />

              <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
                <div className="animate-fade-in-up">
                  <Badge
                    className="mb-4 text-xs font-semibold px-3 py-1 border-0"
                    style={{
                      background: "rgba(255,20,147,0.1)",
                      color: "#FF1493",
                    }}
                  >
                    ✨ India's #1 AI Pose Generator
                  </Badge>
                  <h1 className="text-4xl md:text-5xl font-black font-display leading-tight mb-4">
                    Create <span className="pink-gradient-text">Stunning</span>
                    <br />
                    Poses with{" "}
                    <span className="gold-gradient-text">AI Magic</span>
                  </h1>
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    Ultra-realistic Bollywood-style photos. Weddings, Instagram
                    reels, couple shoots — all with your{" "}
                    <strong>Poseify AI</strong> watermark.
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <Button
                      size="lg"
                      className="font-semibold px-8 py-3 text-base border-0 animate-pulse-glow neon-glow transition-smooth"
                      style={{
                        background: "linear-gradient(135deg, #FF1493, #FF69B4)",
                        color: "#fff",
                      }}
                      onClick={() => setActiveSection("generator")}
                      data-ocid="hero.generate_cta"
                    >
                      <Sparkles size={18} className="mr-2" />✨ Generate Pose
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="font-semibold px-8 py-3 text-base transition-smooth"
                      style={{ borderColor: "#FFD700", color: "#B8860B" }}
                      onClick={() => setActiveSection("gallery")}
                      data-ocid="hero.gallery_cta"
                    >
                      View Gallery
                    </Button>
                  </div>
                  <div className="flex items-center gap-6 mt-8">
                    {[
                      ["10K+", "Poses Generated"],
                      ["500+", "Templates"],
                      ["4.9★", "Rating"],
                    ].map(([val, label]) => (
                      <div key={label}>
                        <div className="text-2xl font-black font-display pink-gradient-text">
                          {val}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hero Image with watermark */}
                <div className="relative animate-fade-in">
                  <div
                    className="relative rounded-3xl overflow-hidden shadow-2xl"
                    style={{ boxShadow: "0 24px 80px rgba(255,20,147,0.25)" }}
                  >
                    <WatermarkImage
                      src="/assets/generated/poseify-hero-banner.dim_1200x600.jpg"
                      alt="Poseify AI Hero"
                      className="w-full aspect-[4/3]"
                      size="lg"
                    />
                  </div>
                  {/* Floating badge */}
                  <div
                    className="absolute -bottom-4 -left-4 px-4 py-2 rounded-2xl shadow-xl"
                    style={{
                      background: "linear-gradient(135deg, #FFD700, #FFA500)",
                    }}
                  >
                    <p className="text-xs font-bold text-white">
                      🔐 Copyright Protected
                    </p>
                    <p className="text-[10px] text-white/80">
                      Poseify AI Watermark
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Categories Section */}
            <section
              className="py-16"
              style={{ background: "#fff" }}
              data-ocid="categories.section"
            >
              <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-black font-display mb-2">
                    <span className="pink-gradient-text">Pose</span>{" "}
                    <span className="gold-gradient-text">Categories</span>
                  </h2>
                  <p className="text-muted-foreground">
                    50+ AI-generated poses in each category
                  </p>
                </div>
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3"
                  data-ocid="categories.list"
                >
                  {CATEGORIES.map((cat, i) => (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => setActiveSection("gallery")}
                      data-ocid={`categories.item.${i + 1}`}
                      className="group flex flex-col items-center gap-2 p-4 rounded-2xl border transition-smooth hover:shadow-lg"
                      style={{ borderColor: "rgba(255,20,147,0.15)" }}
                    >
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-smooth`}
                      >
                        {cat.icon}
                      </div>
                      <span className="text-xs font-semibold font-display text-foreground">
                        {cat.label}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {cat.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Trending Section */}
            <section
              className="py-16"
              style={{ background: "#FFF0F8" }}
              data-ocid="trending.section"
            >
              <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-black font-display flex items-center gap-2">
                      <Flame size={22} style={{ color: "#FF1493" }} />
                      <span className="pink-gradient-text">Trending</span>{" "}
                      <span>Poses Today</span>
                    </h2>
                    <p className="text-muted-foreground text-sm mt-1">
                      Click to load in generator
                    </p>
                  </div>
                </div>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3"
                  data-ocid="trending.list"
                >
                  {TRENDING_PROMPTS.map((p, i) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => loadTrendingPrompt(p)}
                      data-ocid={`trending.item.${i + 1}`}
                      className="group text-left p-4 rounded-xl border transition-smooth hover:shadow-md flex items-center gap-3"
                      style={{
                        background: "#fff",
                        borderColor: "rgba(255,20,147,0.15)",
                      }}
                    >
                      <span className="text-lg">🔥</span>
                      <span className="text-sm text-foreground font-medium line-clamp-2 flex-1">
                        {p}
                      </span>
                      <ChevronRight
                        size={14}
                        className="text-muted-foreground shrink-0 group-hover:translate-x-1 transition-smooth"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Sample Gallery Preview */}
            <section
              className="py-16"
              style={{ background: "#fff" }}
              data-ocid="gallery_preview.section"
            >
              <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-black font-display">
                    <span className="gold-gradient-text">AI Pose</span>{" "}
                    <span>Gallery</span>
                  </h2>
                  <Button
                    variant="ghost"
                    className="text-sm font-medium transition-smooth"
                    style={{ color: "#FF1493" }}
                    onClick={() => setActiveSection("gallery")}
                    data-ocid="gallery_preview.view_all"
                  >
                    View All <ChevronRight size={14} className="ml-1" />
                  </Button>
                </div>
                <div
                  className="grid grid-cols-2 md:grid-cols-3 gap-4"
                  data-ocid="gallery_preview.list"
                >
                  {GALLERY_POSES.slice(0, 3).map((pose, i) => (
                    <PoseCard
                      key={pose.title}
                      image={pose.image}
                      title={pose.title}
                      category={pose.category}
                      tags={pose.tags}
                      data-ocid={`gallery_preview.item.${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ──────────── GENERATOR ──────────── */}
        {activeSection === "generator" && (
          <section
            className="py-12 min-h-[80vh]"
            style={{
              background: "linear-gradient(135deg, #FFF0F8 0%, #FFF8F0 100%)",
            }}
            data-ocid="generator.section"
          >
            <div className="max-w-4xl mx-auto px-4">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-black font-display mb-2">
                  <span className="pink-gradient-text">AI Pose</span>{" "}
                  <span className="gold-gradient-text">Generator</span>
                </h2>
                <p className="text-muted-foreground">
                  Describe your perfect pose. AI will create a watermarked
                  image.
                </p>
              </div>

              {/* Prompt box */}
              <div
                className="rounded-3xl p-6 mb-8 shadow-xl"
                style={{
                  background: "#fff",
                  boxShadow: "0 8px 40px rgba(255,20,147,0.12)",
                }}
              >
                <label
                  className="block text-sm font-semibold text-foreground mb-3"
                  htmlFor="pose-prompt"
                >
                  ✨ Describe Your Pose
                </label>
                <textarea
                  id="pose-prompt"
                  data-ocid="generator.prompt_input"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Example: Bride in red lehenga, Taj Mahal background, golden hour lighting, Bollywood style..."
                  className="w-full p-4 rounded-2xl border text-sm font-body resize-none focus:outline-none focus:ring-2 transition-smooth"
                  style={{
                    borderColor: "rgba(255,20,147,0.3)",
                    minHeight: "120px",
                    background: "#FFF8F0",
                    color: "var(--foreground)",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#FF1493";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(255,20,147,0.3)";
                  }}
                />

                {/* Quick tags */}
                <div className="flex gap-2 flex-wrap mt-3">
                  {[
                    "Bollywood Style",
                    "Golden Hour",
                    "Traditional",
                    "Modern",
                    "Outdoor",
                    "Studio",
                  ].map((tag) => (
                    <button
                      type="button"
                      key={tag}
                      onClick={() =>
                        setPrompt((p) =>
                          p ? `${p}, ${tag.toLowerCase()}` : tag.toLowerCase(),
                        )
                      }
                      data-ocid={`generator.quick_tag_${tag.toLowerCase().replace(/ /g, "_")}`}
                      className="text-xs px-3 py-1 rounded-full border transition-smooth hover:shadow-sm"
                      style={{
                        borderColor: "rgba(255,20,147,0.25)",
                        color: "#FF1493",
                        background: "rgba(255,20,147,0.05)",
                      }}
                    >
                      + {tag}
                    </button>
                  ))}
                </div>

                <Button
                  size="lg"
                  disabled={!prompt.trim() || isGenerating}
                  onClick={handleGenerate}
                  data-ocid="generator.generate_button"
                  className="mt-5 w-full text-base font-bold py-4 rounded-2xl border-0 neon-glow transition-smooth disabled:opacity-60"
                  style={{
                    background: "linear-gradient(135deg, #FF1493, #FF69B4)",
                    color: "#fff",
                  }}
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin mr-2" />
                      Generating Magic...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} className="mr-2" />✨ Generate Pose
                    </>
                  )}
                </Button>
              </div>

              {/* Generated output */}
              {isGenerating && (
                <div
                  className="rounded-3xl overflow-hidden shadow-xl animate-fade-in"
                  style={{ background: "#fff", minHeight: "400px" }}
                  data-ocid="generator.loading_state"
                >
                  <div
                    className="w-full h-80 shimmer-bg rounded-3xl"
                    style={{ background: "#f0e4f0" }}
                  />
                  <div className="p-4 text-center text-sm text-muted-foreground font-medium">
                    🎨 Creating your Poseify AI masterpiece...
                  </div>
                </div>
              )}

              {generatedImage && !isGenerating && (
                <div
                  className="rounded-3xl overflow-hidden shadow-2xl animate-fade-in"
                  style={{ boxShadow: "0 16px 60px rgba(255,20,147,0.2)" }}
                  data-ocid="generator.result"
                >
                  <WatermarkImage
                    src={generatedImage}
                    alt="Generated Pose"
                    className="w-full aspect-[4/3]"
                    size="lg"
                  />
                  <div
                    className="p-4 flex items-center justify-between"
                    style={{ background: "#fff" }}
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground font-display">
                        Your AI Pose is Ready!
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                        <Sparkles size={10} style={{ color: "#FFD700" }} />
                        Poseify AI watermark applied for copyright protection
                      </p>
                    </div>
                    <Button
                      size="sm"
                      className="border-0 font-semibold"
                      style={{
                        background: "linear-gradient(135deg, #FFD700, #FFA500)",
                        color: "#1a1a1a",
                      }}
                      data-ocid="generator.save_button"
                    >
                      Save to Gallery
                    </Button>
                  </div>
                </div>
              )}

              {!generatedImage && !isGenerating && (
                <div
                  className="rounded-3xl p-12 text-center border-2 border-dashed"
                  style={{
                    borderColor: "rgba(255,20,147,0.2)",
                    background: "rgba(255,255,255,0.5)",
                  }}
                  data-ocid="generator.empty_state"
                >
                  <Camera
                    size={48}
                    className="mx-auto mb-4 opacity-30"
                    style={{ color: "#FF1493" }}
                  />
                  <p className="text-muted-foreground font-medium">
                    Your AI-generated pose will appear here
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    With Poseify AI watermark for copyright protection
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ──────────── GALLERY ──────────── */}
        {activeSection === "gallery" && (
          <section
            className="py-12 min-h-[80vh]"
            style={{ background: "#FFF8F0" }}
            data-ocid="gallery.section"
          >
            <div className="max-w-6xl mx-auto px-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black font-display">
                  <span className="pink-gradient-text">My Pose</span>{" "}
                  <span className="gold-gradient-text">Gallery</span>
                </h2>
                <div
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border"
                  style={{
                    borderColor: "rgba(255,20,147,0.2)",
                    background: "#fff",
                  }}
                >
                  <Search size={14} style={{ color: "#FF1493" }} />
                  <input
                    type="text"
                    placeholder="Search poses..."
                    data-ocid="gallery.search_input"
                    className="text-sm border-none outline-none bg-transparent font-body"
                    style={{ width: "160px", color: "var(--foreground)" }}
                  />
                </div>
              </div>

              {/* Category filter tabs */}
              <div
                className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide"
                data-ocid="gallery.filter_tabs"
              >
                {["All", ...CATEGORIES.map((c) => c.label)].map((label, i) => (
                  <button
                    type="button"
                    key={label}
                    data-ocid={`gallery.filter_tab.${i + 1}`}
                    className="shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-smooth"
                    style={
                      i === 0
                        ? {
                            background:
                              "linear-gradient(135deg, #FF1493, #FF69B4)",
                            color: "#fff",
                          }
                        : {
                            background: "#fff",
                            color: "var(--foreground)",
                            border: "1px solid rgba(255,20,147,0.2)",
                          }
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                data-ocid="gallery.list"
              >
                {GALLERY_POSES.map((pose, i) => (
                  <PoseCard
                    key={pose.title}
                    image={pose.image}
                    title={pose.title}
                    category={pose.category}
                    tags={pose.tags}
                    data-ocid={`gallery.item.${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ──────────── STUDIO ──────────── */}
        {activeSection === "studio" && (
          <section
            className="py-12 min-h-[80vh]"
            style={{ background: "#FFF8F0" }}
            data-ocid="studio.section"
          >
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-10">
                <Badge
                  className="mb-3 text-xs font-semibold px-3 py-1 border-0"
                  style={{
                    background: "rgba(255,215,0,0.15)",
                    color: "#B8860B",
                  }}
                >
                  🎬 Pre-Wedding Video Studio
                </Badge>
                <h2 className="text-3xl font-black font-display mb-2">
                  <span className="gold-gradient-text">Cinematic</span>{" "}
                  <span className="pink-gradient-text">Reel Templates</span>
                </h2>
                <p className="text-muted-foreground">
                  25 Reel Templates + 25 Cinematic Styles — All with Poseify AI
                  watermark
                </p>
              </div>

              {/* Reel Templates */}
              <h3 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
                <Video size={18} style={{ color: "#FF1493" }} />
                Reel Templates
              </h3>
              <div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-12"
                data-ocid="studio.reel_list"
              >
                {VIDEO_TEMPLATES.map((vid, i) => (
                  <VideoCard
                    key={vid.title}
                    thumbnail={vid.thumbnail}
                    title={vid.title}
                    style={vid.style}
                    duration={vid.duration}
                    rating={vid.rating}
                    isPremium={vid.isPremium}
                    data-ocid={`studio.reel.item.${i + 1}`}
                  />
                ))}
              </div>

              {/* Cinematic Styles */}
              <h3 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
                <Star size={18} style={{ color: "#FFD700" }} />
                Cinematic Styles
              </h3>
              <div
                className="grid grid-cols-2 md:grid-cols-5 gap-3"
                data-ocid="studio.styles_list"
              >
                {[
                  { icon: "🚁", label: "Drone Shot" },
                  { icon: "🎬", label: "Bollywood" },
                  { icon: "🌊", label: "Slow Motion" },
                  { icon: "🌅", label: "Golden Hour" },
                  { icon: "🌙", label: "Night Romance" },
                  { icon: "🌸", label: "Spring Bloom" },
                  { icon: "🏰", label: "Heritage" },
                  { icon: "🌊", label: "Beach Waves" },
                  { icon: "🎆", label: "Fireworks" },
                  { icon: "🌿", label: "Forest Mist" },
                ].map((style, i) => (
                  <button
                    type="button"
                    key={style.label}
                    data-ocid={`studio.style.item.${i + 1}`}
                    className="group flex flex-col items-center gap-2 p-4 rounded-2xl border transition-smooth hover:shadow-lg"
                    style={{
                      background: "#fff",
                      borderColor: "rgba(255,20,147,0.15)",
                    }}
                  >
                    <span className="text-2xl group-hover:scale-110 transition-smooth">
                      {style.icon}
                    </span>
                    <span className="text-xs font-semibold font-display text-center">
                      {style.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer
        className="py-10 border-t mt-8"
        style={{
          background: "linear-gradient(135deg, #1a0a14 0%, #1a0d0a 100%)",
          borderColor: "rgba(255,20,147,0.2)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <img
              src="/assets/generated/poseify-logo-transparent.dim_120x120.png"
              alt="Poseify AI"
              className="w-7 h-7 rounded-lg object-cover"
            />
            <span className="text-base font-black font-display pink-gradient-text">
              Poseify
            </span>
            <span className="text-base font-black font-display gold-gradient-text">
              AI
            </span>
          </div>
          <p
            className="text-xs mb-1"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            All images protected by{" "}
            <strong style={{ color: "#FFD700" }}>Poseify AI</strong> watermark.
            Unauthorized copying is prohibited.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#FF1493" }}
              className="hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
