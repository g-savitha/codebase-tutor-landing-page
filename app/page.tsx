import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import Image from "next/image";
import Link from "next/link";
import { ProductPreview } from "./components/ProductPreview";
import { PitchNav } from "./components/PitchNav";
import { marketplaceUrl } from "../content/setup";
import { useCases, youtubeUrl } from "../content/pitch";

const architecture = [
  ["01", "Start with the workspace", "The repository stays attached to every explanation and question."],
  ["02", "Build focused context", "CodeSensei selects useful source while leaving out dependencies, generated files, and secrets."],
  ["03", "Ask an ACP agent to analyze it", "The agent traces the structure, responsibilities, control flow, and anything it could not verify."],
  ["04", "Choose how you want to learn", "Create a written guide or start a voice-based Knowledge Check."],
  ["05", "Run the voice loop", "PortAudio + VAD → speech-to-text → evaluation → text-to-speech."],
  ["06", "Keep the code in view", "VS Code opens the relevant file and highlights the range behind the question."],
];

const stack = [
  ["VS Code + TypeScript", "Product surface", "The tutor lives in the editor, next to the code it is talking about."],
  ["Agent Client Protocol", "Agent integration", "ACP lets CodeSensei work with compatible analysis agents instead of depending on one provider."],
  ["Curated source policy", "Context boundary", "The agent gets focused source context, not an unfiltered dump of the repository."],
  ["PortAudio + VAD", "Voice input", "PortAudio captures the mic. Voice activity detection works out when the developer starts and stops speaking."],
  ["Voxtral / OpenAI-compatible STT", "Speech recognition", "The spoken answer becomes text that the evaluator can reason about."],
  ["ACP or compatible chat + Kokoro", "Evaluation and playback", "The evaluator asks the next question, and a configurable speech service reads it back."],
];

const challenges = [
  ["01", "Keeping answers tied to the repository", "A generic explanation is easy to generate and hard to trust. We needed file paths, source ranges, and structured context so a developer can always get back to the code behind an answer.", "Repository context + editor navigation"],
  ["02", "Shipping native audio without surprises", "The microphone layer uses a native PortAudio addon. One binary does not work across every OS and CPU, so the release pipeline now builds and checks each supported target separately.", "Platform-specific VSIX packages"],
  ["03", "Giving the agent enough context, but not everything", "A folder tree is too shallow. The whole repository is too noisy and may contain sensitive files. The source policy creates a focused, read-only view and calls out what was not inspected.", "Curated source + explicit unknowns"],
  ["04", "Making a multi-step voice loop feel simple", "One turn crosses microphone capture, silence detection, transcription, evaluation, speech generation, and playback. Any part can fail or need to stop, so each boundary has cancellation and diagnostics.", "An observable, interruptible pipeline"],
];

const roadmap = [
  ["NEXT", "Make Code Tutor conversational", "Today, Code Tutor writes a Markdown guide. The next step is a tutor you can interrupt, question, and ask to explain the same idea in simpler words."],
  ["NEXT", "Draw and explain architecture", "Generate component and execution-flow diagrams from the repository, then connect every box back to the files that support it."],
  ["EXPLORE", "Suggest what to learn next", "Use gaps from Knowledge Check to point the developer toward the modules and concepts worth revisiting."],
  ["EXPLORE", "Create team onboarding paths", "Let teams define what a backend engineer, frontend engineer, or new maintainer should understand first."],
  ["EXPLORE", "Explain through code, diagrams, and voice", "Some ideas are easier to see than read. Let developers switch between source, diagrams, short examples, and spoken walkthroughs."],
  ["EXPLORE", "Remember progress between sessions", "Keep track of what the developer has already explained well and where they still need practice."],
];

export default function PitchHome() {
  const hasVideo = youtubeUrl.startsWith("https://");

  return (
    <Theme theme={neutralTheme} mode="light">
      <a className="skip-link" href="#pitch-main">Skip to content</a>
      <div className="pitch-page" id="top">
        <PitchNav />

        <main id="pitch-main">
          <section className="pitch-hero pitch-shell">
            <div className="pitch-hero-copy">
              <p className="pitch-kicker"><span /> A practical way to learn an unfamiliar codebase</p>
              <h1>You inherited the code.<br /><em>Not the context.</em></h1>
              <p className="pitch-hero-lede">CodeSensei helps you work out how a repository fits together. When you think you understand it, it asks you to explain the code back.</p>
              <div className="pitch-actions">
                <a className="pitch-button pitch-button-primary" href="#two-paths">See how it works <span>↓</span></a>
                <a className="pitch-button pitch-button-secondary" href={marketplaceUrl} target="_blank" rel="noreferrer">View on Marketplace <span>↗</span></a>
              </div>
              <dl className="pitch-hero-proof">
                <div><dt>Where</dt><dd>Inside VS Code</dd></div>
                <div><dt>Grounding</dt><dd>Your repository</dd></div>
                <div><dt>Learning loop</dt><dd>Guide + recall</dd></div>
              </dl>
            </div>
            <div className="pitch-hero-stage" aria-label="AI CodeSensei learning loop preview">
              <div className="pitch-orbit pitch-orbit-one" />
              <div className="pitch-orbit pitch-orbit-two" />
              <article className="pitch-stage-card pitch-stage-repo">
                <span>UNFAMILIAR_REPO/</span>
                <ul><li>src/</li><li>services/</li><li>orchestrator.ts</li><li>README.md</li></ul>
              </article>
              <article className="pitch-stage-card pitch-stage-tutor"><span>REACTIVE</span><strong>Code Tutor</strong><small>Build the mental model</small></article>
              <article className="pitch-stage-card pitch-stage-check"><span>PROACTIVE</span><strong>Knowledge Check</strong><small>Defend the mental model</small></article>
              <div className="pitch-stage-center"><Image src="/product-icon.svg" alt="" width={52} height={52} /><span>UNDERSTAND</span></div>
            </div>
          </section>

          <section className="pitch-problem" id="problem">
            <div className="pitch-shell pitch-problem-grid">
              <div className="pitch-section-number">01 / THE PROBLEM</div>
              <div className="pitch-problem-copy">
                <p className="pitch-overline">Day one in a living system</p>
                <h2>A folder tree is not a mental model.</h2>
                <p>You can read every file and still miss how the system behaves as a whole. The useful context usually sits between modules, conventions, and decisions that were never written down.</p>
              </div>
              <ol className="pitch-friction-list">
                <li><span>01</span><strong>Where should I start?</strong><small>Before you understand the system, every directory looks equally important.</small></li>
                <li><span>02</span><strong>What happens after this function runs?</strong><small>The real behavior often crosses several modules and provider boundaries.</small></li>
                <li><span>03</span><strong>Do I understand it, or does it just look familiar?</strong><small>You usually find out when someone asks you to explain the trade-off.</small></li>
                <li><span>04</span><strong>What can I change safely?</strong><small>A small diff can still touch a part of the system you have not seen yet.</small></li>
              </ol>
            </div>
          </section>

          <section className="pitch-insight pitch-shell">
            <p className="pitch-section-number">02 / THE INSIGHT</p>
            <blockquote>A summary helps you start.<br /><em>Explaining the code is what makes it stick.</em></blockquote>
            <div className="pitch-equation" aria-label="Guidance plus active recall creates durable understanding">
              <span>Guidance</span><b>+</b><span>Active recall</span><b>=</b><strong>Durable understanding</strong>
            </div>
          </section>

          <section className="pitch-paths" id="two-paths">
            <div className="pitch-shell">
              <header className="pitch-section-heading">
                <p className="pitch-section-number">03 / TWO LEARNING PATHS</p>
                <h2>Get help when you are stuck.<br />Test yourself when you are ready.</h2>
                <p>Both modes work from the same repository context, but they solve different parts of learning.</p>
              </header>

              <article className="pitch-path pitch-path-tutor">
                <div className="pitch-path-copy">
                  <p className="pitch-path-label"><span>REACTIVE</span> CODE TUTOR</p>
                  <h3>Start with a map of the codebase.</h3>
                  <p>Code Tutor finds the entry points, important files, control flow, conventions, and a sensible first contribution. It also says what it could not verify, which is just as useful.</p>
                  <div className="pitch-depths"><span>Quick overview</span><span>Guided walkthrough</span><span>Deep dive</span></div>
                  <ul className="pitch-checks">
                    <li>Curated, read-only source context</li><li>Clear unknowns instead of invented certainty</li><li>Safe first-contribution guidance</li><li>A reusable CODESENSEI.md guide</li>
                  </ul>
                </div>
                <article className="pitch-guide-preview">
                  <header><span>CODESENSEI.md</span><span>GUIDED WALKTHROUGH</span></header>
                  <p>YOUR CODEBASE, EXPLAINED</p><h4>How the system thinks</h4>
                  <div className="pitch-guide-line wide" /><div className="pitch-guide-line" /><div className="pitch-guide-line short" />
                  <section><small>SAFE FIRST CHANGE</small><strong>Improve source-policy diagnostics</strong><code>src/tutor/sourcePolicy.ts</code></section>
                  <footer><span>Grounded in inspected files</span><span>Unknowns included</span></footer>
                </article>
              </article>

              <article className="pitch-path pitch-path-check">
                <div className="pitch-check-visual"><ProductPreview compact /></div>
                <div className="pitch-path-copy">
                  <p className="pitch-path-label"><span>PROACTIVE</span> KNOWLEDGE CHECK</p>
                  <h3>Now explain what you understood.</h3>
                  <p>Knowledge Check asks about the repository you opened. It brings up the relevant file, highlights the source, listens to your answer, and follows up on your reasoning.</p>
                  <ul className="pitch-checks">
                    <li>Questions grounded in architecture and implementation</li><li>Source-aware editor navigation</li><li>Contextual follow-up questions</li><li>Configurable limits and stop controls</li>
                  </ul>
                  <blockquote>“What trade-off is this fallback making, and when would you choose the realtime path?”</blockquote>
                </div>
              </article>
            </div>
          </section>

          <section className="pitch-loop pitch-shell" aria-labelledby="loop-title">
            <header><p className="pitch-section-number">04 / THE LOOP</p><h2 id="loop-title">A simple loop you can repeat as the codebase grows.</h2></header>
            <ol>
              {[["01","Explore"],["02","Get guidance"],["03","Build the model"],["04","Explain it aloud"],["05","Find the gaps"],["06","Contribute"]].map(([n,label]) => <li key={n}><span>{n}</span><strong>{label}</strong></li>)}
            </ol>
          </section>

          <section className="pitch-architecture" id="architecture">
            <div className="pitch-shell">
              <header className="pitch-section-heading pitch-heading-light">
                <p className="pitch-section-number">05 / UNDER THE HOOD</p>
                <h2>The code stays in the conversation.</h2>
                <p>The same repository context powers the written guide, the questions, and the editor navigation.</p>
              </header>
              <ol className="pitch-architecture-flow">
                {architecture.map(([n,title,body]) => <li key={n}><span>{n}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}
              </ol>

              <section className="pitch-system-diagram" aria-labelledby="system-diagram-title">
                <header>
                  <p>Current system architecture</p>
                  <h3 id="system-diagram-title">One analysis feeds both learning modes.</h3>
                </header>
                <div className="pitch-diagram-grid">
                  <div className="pitch-diagram-pipeline">
                    <div className="pitch-diagram-node pitch-node-workspace"><small>INPUT</small><strong>VS Code workspace</strong><span>Source files · project structure</span></div>
                    <div className="pitch-diagram-arrow" aria-hidden="true">→</div>
                    <div className="pitch-diagram-node pitch-node-context"><small>GROUNDING</small><strong>Curated context</strong><span>Eligible source · key ranges · unknowns</span></div>
                    <div className="pitch-diagram-arrow" aria-hidden="true">→</div>
                    <div className="pitch-diagram-node pitch-node-agent"><small>ANALYSIS</small><strong>ACP agent</strong><span>Architecture · flow · responsibilities</span></div>
                  </div>
                  <div className="pitch-diagram-split">
                    <div className="pitch-branch-stem" aria-hidden="true" />
                    <p>One analysis, two ways to learn</p>
                    <div className="pitch-branch-line" aria-hidden="true" />
                    <div className="pitch-diagram-outputs">
                      <div className="pitch-diagram-output pitch-output-tutor"><small>REACTIVE PATH</small><strong>Code Tutor</strong><span>CODESENSEI.md</span><em>Build the mental model</em></div>
                      <div className="pitch-diagram-output pitch-output-check"><small>PROACTIVE PATH</small><strong>Knowledge Check</strong><span>Voice + source navigation</span><em>Validate the mental model</em></div>
                    </div>
                  </div>
                </div>
                <p className="pitch-diagram-caption">The agent builds a shared view of the repository. Code Tutor writes that view into a guide. Knowledge Check uses it to ask questions, open the right file, and respond to the developer’s answer.</p>
              </section>

              <section className="pitch-sequence-diagrams" aria-label="Code Tutor and Knowledge Check execution flows">
                <article>
                  <header><span>FLOW A</span><h3>Code Tutor</h3></header>
                  <ol><li><b>1</b><span>Choose depth<small>Quick · Guided · Deep</small></span></li><li><b>2</b><span>Analyze source<small>Structure · flow · conventions</small></span></li><li><b>3</b><span>Write guide<small>CODESENSEI.md</small></span></li><li><b>4</b><span>Start contributing<small>Safe first change</small></span></li></ol>
                </article>
                <article>
                  <header><span>FLOW B</span><h3>Knowledge Check</h3></header>
                  <ol><li><b>1</b><span>Ask a question<small>Grounded in source</small></span></li><li><b>2</b><span>Open exact code<small>File + highlighted range</small></span></li><li><b>3</b><span>Capture answer<small>PortAudio · VAD · STT</small></span></li><li><b>4</b><span>Evaluate + follow up<small>Feedback · TTS</small></span></li></ol>
                </article>
              </section>

              <section className="pitch-tech-stack" aria-labelledby="tech-stack-title">
                <header><p className="pitch-section-number">TECH STACK</p><h3 id="tech-stack-title">Each layer has one clear job.</h3></header>
                <ul>{stack.map(([title,role,body]) => <li key={title}><span>{role}</span><h4>{title}</h4><p>{body}</p></li>)}</ul>
              </section>
            </div>
          </section>

          <section className="pitch-challenges pitch-shell" id="challenges">
            <header className="pitch-section-heading">
              <p className="pitch-section-number">06 / ENGINEERING REALITY</p>
              <h2>The difficult work sits between the features.</h2>
              <p>The guide and voice interview are easy to describe. Making them reliable meant dealing with source grounding, native binaries, access boundaries, and a voice pipeline with several moving parts.</p>
            </header>
            <ol>
              {challenges.map(([n,title,body,outcome]) => <li key={n}><span>{n}</span><div><h3>{title}</h3><p>{body}</p><strong>{outcome}</strong></div></li>)}
            </ol>
          </section>

          <section className="pitch-roadmap" id="roadmap">
            <div className="pitch-shell">
              <header className="pitch-section-heading pitch-heading-light">
                <p className="pitch-section-number">07 / WHERE THIS GOES NEXT</p>
                <h2>Next, Code Tutor should feel like someone you can talk to.</h2>
                <p>The current version generates a useful guide. We want to make that experience conversational, visual, and easier to adapt to different teams.</p>
              </header>
              <ul>
                {roadmap.map(([phase,title,body],index) => <li key={title} className={index < 2 ? "pitch-roadmap-priority" : ""}><span>{phase}</span><h3>{title}</h3><p>{body}</p></li>)}
              </ul>
              <p className="pitch-roadmap-note">Roadmap items are future direction, not capabilities claimed in the current release.</p>
            </div>
          </section>

          <section className="pitch-demo pitch-shell" id="demo">
            <div className="pitch-demo-copy">
              <p className="pitch-section-number">08 / PRODUCT DEMO</p>
              <h2>See the full loop in one repository.</h2>
              <p>The demo starts with Code Tutor mapping the project, then moves into a Knowledge Check that opens the source and asks the developer to reason about it.</p>
              <a className="pitch-text-link" href={marketplaceUrl} target="_blank" rel="noreferrer">Open the Marketplace listing <span>↗</span></a>
            </div>
            {hasVideo ? (
              <div className="pitch-video-frame"><iframe src={youtubeUrl} title="AI CodeSensei product demonstration" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>
            ) : (
              <div className="pitch-video-placeholder" aria-label="AI CodeSensei demo video coming soon">
                <div className="pitch-video-code"><span>DEMO_01</span><code>repo → guide → question → insight</code></div>
                <button type="button" aria-label="Demo video coming soon"><span>▶</span></button>
                <p><strong>See AI CodeSensei in action</strong><small>Demo video coming soon</small></p>
              </div>
            )}
          </section>

          <section className="pitch-use-cases pitch-shell">
            <header className="pitch-section-heading"><p className="pitch-section-number">09 / WHERE IT HELPS</p><h2>The same problem shows up in more places than onboarding.</h2></header>
            <ul>{useCases.map(([n,title,body]) => <li key={n}><span>{n}</span><h3>{title}</h3><p>{body}</p></li>)}</ul>
          </section>

          <section className="pitch-difference">
            <div className="pitch-shell pitch-difference-inner">
              <p className="pitch-section-number">10 / WHY CODESENSEI</p>
              <h2>Reading is the first step.<br /><em>Understanding takes practice.</em></h2>
              <div className="pitch-difference-grid"><span>Repository-grounded</span><span>Source-aware</span><span>Voice-driven</span><span>Unknowns visible</span><span>Contribution-oriented</span><span>Built into the editor</span></div>
            </div>
          </section>

          <section className="pitch-final pitch-shell">
            <Image src="/product-icon.svg" alt="" width={56} height={56} />
            <p className="pitch-kicker">Your next unfamiliar repository</p>
            <h2>Learn how the code fits together.<br /><em>Then explain it in your own words.</em></h2>
            <div className="pitch-actions">
              <a className="pitch-button pitch-button-primary" href={marketplaceUrl} target="_blank" rel="noreferrer">Install the extension <span>↗</span></a>
              <a className="pitch-button pitch-button-secondary" href="#demo">Watch the demo <span>↑</span></a>
            </div>
          </section>
        </main>

        <footer className="pitch-footer">
          <div className="pitch-shell pitch-footer-main">
            <div><Link className="pitch-brand" href="#top"><Image src="/product-icon.svg" alt="" width={28} height={28} /><span>AI CodeSensei</span></Link><p>Guided codebase learning and active recall, inside VS Code.</p></div>
            <nav aria-label="Footer navigation"><a href={marketplaceUrl} target="_blank" rel="noreferrer">Marketplace</a><a href="#architecture">Architecture</a><a href="#challenges">Challenges</a><a href="#roadmap">Roadmap</a><a href="#demo">Demo</a></nav>
          </div>
          <div className="pitch-shell pitch-footer-authors">
            <span>Built with ❤️ by</span>
            <a href="https://github.com/sharadcodes/" target="_blank" rel="noreferrer">@sharadcodes</a>,
            <a href="https://github.com/g-savitha/" target="_blank" rel="noreferrer">@g-savitha</a>, and
            <a href="https://github.com/iamnabina" target="_blank" rel="noreferrer">@iamnabina</a>
          </div>
        </footer>
      </div>
    </Theme>
  );
}
