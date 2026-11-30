import ProjectHeader from "../../components/ProjectHeader/ProjectHeader";
import image1 from "../../assets/projects/Dvimaya/dvimaya-1.png";
import image2 from "../../assets/projects/Dvimaya/dvimaya-2.png";
import image3 from "../../assets/projects/Dvimaya/dvimaya-3.png";
import Batch from "../../components/Batch/Batch";
import { techStackIcons } from "../../data/techStackMeta";
import { Footer } from "../../components/Footer/Footer";
import { ShieldCheck, Cpu, Database, CheckCircle2, Github, ExternalLink } from "lucide-react";

const dvimayaTech = [
  "Python",
  "TensorFlow",
  "scikit-learn",
  "Pandas",
  "OpenCV",
  "NumPy",
];

export const Dvimaya = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <ProjectHeader
        title="Dvimaya"
        url="https://github.com/PranavDalvi/Dvimaya-App"
        backTo="/projects"
      />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 md:py-12 space-y-10 leading-relaxed">
        {/* Hero Section */}
        <section className="text-center space-y-4">
          <span className="inline-flex px-3.5 py-1 rounded-full border border-line-tint/35 bg-surface-tint/60 text-xs uppercase tracking-[0.16em] text-accent-soft">
            Master's Research Project &bull; Cybersecurity & ML
          </span>
          <h1 className="display-face text-3xl md:text-5xl font-bold text-ink leading-tight">
            Malware Detection via Machine Learning & Binary Visualization
          </h1>
          <p className="text-ink-muted text-base md:text-lg max-w-2xl mx-auto">
            Classifying executable files as safe or malicious by converting raw binaries into visual pattern representations.
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {dvimayaTech.map((t) => {
              const meta = techStackIcons[t];
              return (
                <Batch
                  key={t}
                  title={t}
                  icon={meta?.icon}
                  backgroundColor={meta?.color}
                />
              );
            })}
          </div>
        </section>

        {/* Hero Image */}
        <div className="rounded-2xl overflow-hidden border border-line-tint/30 shadow-[0_20px_45px_rgba(4,9,18,0.5)]">
          <img
            src={image1}
            loading="lazy"
            alt="Dvimaya application interface"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Overview Card */}
        <section className="transperent-card p-6 md:p-8 rounded-2xl border border-line-tint/25 shadow-[0_16px_34px_rgba(2,9,20,0.4)] space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-surface-tint/65 border border-line-tint/25">
              <ShieldCheck className="w-6 h-6 text-accent-soft" />
            </div>
            <h2 className="display-face text-2xl font-bold text-ink">Project Overview</h2>
          </div>
          <p className="text-ink-muted leading-relaxed">
            Dvimaya is a research-driven malware detection system developed as my Master’s research project in Computer Science. Traditional signature-based antivirus scanners often struggle against zero-day or obfuscated binaries. Dvimaya tackles this challenge by transforming <code className="px-1.5 py-0.5 rounded bg-surface-tint/80 border border-line-tint/20 text-accent-soft">.exe</code> binary streams into grayscale/color 2D matrix representations, allowing computer vision and machine learning models to detect malicious structural signatures.
          </p>
        </section>

        {/* Key Features */}
        <section className="transperent-card p-6 md:p-8 rounded-2xl border border-line-tint/25 shadow-[0_16px_34px_rgba(2,9,20,0.4)] space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-surface-tint/65 border border-line-tint/25">
              <Cpu className="w-6 h-6 text-accent-secondary-soft" />
            </div>
            <h2 className="display-face text-2xl font-bold text-ink">Key Features & Architecture</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-surface-panel/60 border border-line-tint/20 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-accent-soft" />
              <h3 className="font-semibold text-ink text-base">Binary Visualization</h3>
              <p className="text-ink-muted text-xs md:text-sm">
                Converts raw binary byte arrays into high-density image matrices revealing code and data segments.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface-panel/60 border border-line-tint/20 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-accent-secondary-soft" />
              <h3 className="font-semibold text-ink text-base">ML Classification</h3>
              <p className="text-ink-muted text-xs md:text-sm">
                Trains CNN and ensemble classification models to distinguish benign vs. malicious visual features.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface-panel/60 border border-line-tint/20 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-accent-tertiary-soft" />
              <h3 className="font-semibold text-ink text-base">Intuitive GUI</h3>
              <p className="text-ink-muted text-xs md:text-sm">
                Built with Python (Eel) and web UI for quick binary drag-and-drop, visual inspection, and instant threat grading.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl overflow-hidden border border-line-tint/25">
              <img
                src={image2}
                loading="lazy"
                alt="Dvimaya feature visualization"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-line-tint/25">
              <img
                src={image3}
                loading="lazy"
                alt="Dvimaya analysis dashboard"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </section>

        {/* Conclusion / Takeaways */}
        <section className="transperent-card p-6 md:p-8 rounded-2xl border border-line-tint/25 shadow-[0_16px_34px_rgba(2,9,20,0.4)] space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-surface-tint/65 border border-line-tint/25">
              <Database className="w-6 h-6 text-accent-soft" />
            </div>
            <h2 className="display-face text-2xl font-bold text-ink">Outcome, Publication & Recognition</h2>
          </div>
          <p className="text-ink-muted leading-relaxed">
            The Dvimaya project proved the viability of using structural visual analysis for malware detection without executing potentially hazardous payload binaries. It achieved <strong className="text-ink">~84% classification accuracy</strong> across benign and malicious samples.
          </p>
          <p className="text-ink-muted leading-relaxed">
            This research was peer-reviewed and published in <strong className="text-ink">The Voice of Creative Research (2025)</strong>, and was awarded <strong className="text-accent-secondary-soft">3rd place in an inter-college research paper presentation</strong>.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href="https://doi.org/10.53032/tvcr/2025.v7n2.45"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-soft to-accent-secondary-soft text-on-accent font-semibold shadow-[0_8px_20px_rgba(32,118,176,0.35)] hover:translate-y-[-1px] transition-transform"
            >
              <ExternalLink size={18} /> View Published Paper (DOI)
            </a>
            <a
              href="https://github.com/PranavDalvi/Dvimaya-App"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl transperent-card text-accent-soft hover:text-ink border border-line-tint/30 hover:border-line-tint/60 font-semibold transition-all"
            >
              <Github size={18} /> View Source Code on GitHub
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
