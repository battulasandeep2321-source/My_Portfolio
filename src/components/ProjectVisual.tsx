import type { ProjectItem } from '../data/projects';

/**
 * Bespoke, honest architectural visual previews built directly from each
 * repository's verified structure and files (zero invented screenshots).
 */
export function ProjectVisual({ project }: { project: ProjectItem }) {
  const accent =
    project.accentHue === 'lime'
      ? '#B8FF2C'
      : project.accentHue === 'emerald'
      ? '#5CE0B8'
      : '#E2E4DC';

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#080908] sm:h-52">
      {/* Subtle architectural dot matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.22] transition-opacity duration-500 group-hover:opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(rgba(242,242,238,0.28) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Ambient glow matching project hue */}
      <div
        aria-hidden="true"
        className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full opacity-[0.18] blur-3xl transition-all duration-700 group-hover:scale-125 group-hover:opacity-[0.34]"
        style={{ backgroundColor: accent }}
      />

      {/* Top window chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.06] bg-black/35 px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#969891]">
        <div className="flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span className="truncate max-w-[165px] sm:max-w-[200px]">
            {project.repoName}
          </span>
        </div>
        <span className="text-[#62645E]">{project.year}</span>
      </div>

      {/* Repo-specific architectural graphic */}
      <div className="relative z-10 flex h-[calc(100%-36px)] items-center justify-center p-4">
        {project.id === 'conversioniq' && (
          <div className="w-full max-w-md rounded-lg border border-white/10 bg-[#101210]/90 p-3.5 transition-transform duration-500 group-hover:scale-[1.02]">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em]">
              <span className="text-[#B8FF2C]">ConversionIQ · FastAPI</span>
              <span className="rounded bg-[#B8FF2C]/15 px-1.5 py-0.5 text-[#B8FF2C]">
                POST /predict
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { label: 'Input', val: 'Product Views' },
                { label: 'Model', val: 'LogReg' },
                { label: 'Tier', val: 'Low/Med/High' },
              ].map((col) => (
                <div
                  key={col.label}
                  className="rounded border border-white/[0.07] bg-black/50 p-2"
                >
                  <div className="font-mono text-[8px] uppercase text-[#62645E]">
                    {col.label}
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[10px] text-[#E6E6E0]">
                    {col.val}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex h-8 items-end gap-1.5">
              {[32, 48, 42, 68, 56, 82, 74, 92, 64, 86, 78, 95].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-sm transition-all duration-500 group-hover:opacity-100"
                  style={{
                    height: `${h}%`,
                    backgroundColor:
                      i >= 9 ? '#B8FF2C' : 'rgba(242,242,238,0.18)',
                    opacity: i >= 9 ? 0.92 : 0.65,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {project.id === 'crypto-pipeline' && (
          <div className="flex w-full items-center justify-between gap-2 px-1">
            {[
              { stage: 'Bronze', sub: 'Raw JSON', color: '#D09A6A' },
              { stage: 'Silver', sub: 'Parquet', color: '#C7CFD4' },
              { stage: 'Gold', sub: 'Analytics', color: '#B8FF2C' },
            ].map((node, i) => (
              <div key={node.stage} className="flex flex-1 items-center gap-2">
                <div className="flex-1 rounded-lg border border-white/10 bg-[#101210]/90 p-2.5 text-center transition-transform duration-300 group-hover:-translate-y-0.5">
                  <div
                    className="mx-auto mb-1.5 h-2 w-2 rounded-full"
                    style={{ backgroundColor: node.color }}
                  />
                  <div className="font-display text-xs font-bold text-[#F2F2EE]">
                    {node.stage}
                  </div>
                  <div className="font-mono text-[9px] text-[#8E9088]">
                    {node.sub}
                  </div>
                </div>
                {i < 2 && (
                  <span className="font-mono text-xs text-[#5CE0B8]">→</span>
                )}
              </div>
            ))}
          </div>
        )}

        {project.id === 'mldv-labs' && (
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[#969891]">
              <span>9 ML Notebooks</span>
              <span className="text-[#B8FF2C]">8 Power BI Labs</span>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="flex h-10 items-center justify-center rounded border border-white/[0.08] bg-[#101210] font-mono text-[9px] text-[#969891] transition-colors duration-300 group-hover:border-[#B8FF2C]/35 group-hover:text-[#F2F2EE]"
                >
                  {i < 6 ? `ML${i + 1}` : `DV${i - 5}`}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between font-mono text-[9px] text-[#62645E]">
              <span>PCA · SVM · K-Means · Reg</span>
              <span>.ipynb / .pbix</span>
            </div>
          </div>
        )}

        {project.id === 'decodelabs-repo' && (
          <div className="grid w-full grid-cols-2 gap-2">
            {[
              { file: 'index1.html', name: 'Discover Dubai' },
              { file: 'index2.html', name: 'Tidal Coffee' },
              { file: 'index3.html', name: 'UI Elements' },
              { file: 'index4.html', name: 'Form Validator' },
            ].map((pg) => (
              <div
                key={pg.file}
                className="rounded-lg border border-white/10 bg-[#101210]/90 p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                <div className="font-mono text-[8px] uppercase text-[#62645E]">
                  {pg.file}
                </div>
                <div className="mt-1 truncate font-sans text-[11px] font-medium text-[#E8E8E2]">
                  {pg.name}
                </div>
              </div>
            ))}
          </div>
        )}

        {project.id === 'codealpha-repo' && (
          <div className="w-full rounded-lg border border-white/10 bg-[#050605] p-3 font-mono text-[10px] leading-relaxed">
            <div className="text-[#62645E]">$ python codealpha_suite</div>
            <div className="mt-1 text-[#5CE0B8]">
              › 1st.py <span className="text-[#969891]">Hangman (words.txt)</span>
            </div>
            <div className="text-[#5CE0B8]">
              › 2nd.py <span className="text-[#969891]">Stock Tracker</span>
            </div>
            <div className="text-[#5CE0B8]">
              › 3rd.py <span className="text-[#969891]">Rule-Based Chatbot</span>
            </div>
          </div>
        )}

        {project.id === 'food-delivery' && (
          <div className="w-full rounded-lg border border-white/10 bg-[#050605] p-3 font-mono text-[10px] leading-relaxed">
            <div className="text-[#E2E4DC]">#include &lt;stdio.h&gt;</div>
            <div className="mt-1 text-[#969891]">
              struct Order &#123; user, bill, history &#125;;
            </div>
            <div className="mt-1.5 flex items-center gap-2 text-[#B8FF2C]">
              <span>●</span>
              <span className="text-[#C7C8C2]">userdata.txt persistent I/O</span>
            </div>
          </div>
        )}

        {project.id === 'shopnow' && (
          <div className="w-full space-y-2 rounded-lg border border-white/10 bg-[#101210]/90 p-3">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5">
              <span className="font-display text-[11px] font-bold text-[#F2F2EE]">
                ShopNow
              </span>
              <div className="flex gap-1.5">
                <span className="h-1 w-5 rounded-full bg-white/20" />
                <span className="h-1 w-5 rounded-full bg-white/20" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((c) => (
                <div
                  key={c}
                  className="h-14 rounded border border-white/[0.07] bg-white/[0.03]"
                />
              ))}
            </div>
          </div>
        )}

        {project.id === 'online-test-portal' && (
          <div className="w-full space-y-2 rounded-lg border border-white/10 bg-[#101210]/90 p-3 font-mono">
            <div className="flex items-center justify-between text-[9px] text-[#5CE0B8]">
              <span>questions.json</span>
              <span>:5500</span>
            </div>
            <div className="h-2 w-4/5 rounded-full bg-white/15" />
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <div className="h-6 rounded border border-white/10 bg-black/40" />
              <div className="h-6 rounded border border-[#5CE0B8]/50 bg-[#5CE0B8]/10" />
              <div className="h-6 rounded border border-white/10 bg-black/40" />
              <div className="h-6 rounded border border-white/10 bg-black/40" />
            </div>
          </div>
        )}

        {project.id === 'atm-simulator' && (
          <div className="flex w-full max-w-[230px] flex-col gap-2 rounded-lg border border-white/10 bg-[#0d1014] p-3 font-mono">
            <div className="flex items-center justify-between text-[9px] text-[#E2E4DC]">
              <span>ATM.html</span>
              <span className="text-[#B8FF2C]">READY</span>
            </div>
            <div className="rounded border border-white/10 bg-black/60 p-2 text-center text-[10px] tracking-[0.22em] text-[#C7C8C2]">
              • • • •
            </div>
            <div className="grid grid-cols-3 gap-1">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <span
                  key={n}
                  className="rounded border border-white/[0.06] bg-white/[0.03] py-0.5 text-center text-[9px] text-[#969891]"
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        )}

        {project.id === 'python-mini' && (
          <div className="grid w-full grid-cols-2 gap-2 font-mono text-[9px]">
            {[
              'QR code generator.py',
              'face detection.py',
              'password generator.py',
              'number guessing .py',
            ].map((script) => (
              <div
                key={script}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#101210]/90 px-2.5 py-2 text-[#D5D6D0] transition-colors group-hover:border-[#B8FF2C]/35"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8FF2C]" />
                <span className="truncate">{script}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
