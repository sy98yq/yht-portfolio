import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import BorderGlow from './components/BorderGlow'
import BrandIcon, { type IconName } from './components/BrandIcon'
import GooeyNav from './components/GooeyNav'

const navItems = [
  { label: '首页', href: '#top' },
  { label: '能力系统', href: '#capabilities' },
  { label: '项目案例', href: '#projects' },
  { label: '协作工具', href: '#collaborators' },
  { label: '联系我', href: '#contact' },
]

const capabilities = [
  {
    label: 'Data Training',
    title: 'Data Training',
    subtitle: '把模糊需求变成可交付的数据规则',
    text: '熟悉图像 Caption、视频 Caption、SFT 单/多轮问答等任务，能从规则理解、样本标注到质检复盘完成稳定交付。',
    metric: '5w+ caption samples',
    shape: 'shape-data',
  },
  {
    label: 'Model Evaluation',
    title: 'Model Evaluation',
    subtitle: '用人类判断校准多模态模型质量',
    text: '参与 T2V / I2V 评测，把 Prompt 一致性、参考图一致性、画面质量和动作自然度落成可执行评分标准。',
    metric: '5000+ T2V / I2V cases',
    shape: 'shape-eval',
  },
  {
    label: 'Workflow System',
    title: 'Workflow System',
    subtitle: '把重复劳动整理成可复用流程',
    text: '使用 Dify、飞书、Excel 与轻量网页工具，优化质检、培训和项目推进，让任务从经验变成系统。',
    metric: 'Dify / Feishu / Excel',
    shape: 'shape-workflow',
  },
  {
    label: 'Content IP',
    title: 'Content IP',
    subtitle: '把 AI 能力翻译成可被看见的内容',
    text: '具备 AI 生图、剧情拆解、镜头拆分、视频剪辑和自媒体运营经验，把技术经验变成可发布作品。',
    metric: 'AIGC content pipeline',
    shape: 'shape-content',
  },
]

const projects = [
  {
    index: '01',
    title: '多模态模型评测项目',
    meta: '2026 / multimodal evaluation',
    text: '完成 5000+ 条 T2V / I2V 评测样本，沉淀维度评分、争议样本记录与视频生成效果评测方法论。',
  },
  {
    index: '02',
    title: '视频 Caption 描述项目',
    meta: '2025 / video caption',
    text: '沉淀主体识别、动作时序、镜头变化、风格特效、低质样本过滤和 Badcase 归因等质检方法。',
  },
  {
    index: '03',
    title: 'SFT 问答质检项目',
    meta: '2024 / sft quality',
    text: '参与 6000+ 文本 SFT / 问答样本质检，整理争议样本、边界 case 与规则补充建议。',
  },
  {
    index: '04',
    title: 'AI 工作流插件',
    meta: 'workflow / tool building',
    text: '用 vibe coding 制作网页插件和统计工具，辅助项目质检、培训与复盘。',
  },
  {
    index: '05',
    title: 'AIGC 内容生产',
    meta: 'content / personal IP',
    text: '完成分镜拆解、AI 生图、视频剪辑和自媒体内容策划，搭建个人 IP 表达链路。',
  },
]

type Collaborator = {
  name: IconName
  role: string
  text: string
  footer: string
  type: 'AI' | 'TOOL'
  tone: string
}

const collaborators: Collaborator[] = [
  {
    name: 'GPT',
    role: 'Core Reasoning',
    text: '用于想法推演、结构拆解、内容改写和标准制定，是我日常 AI 工作的第一入口。',
    footer: 'Reasoning / Writing / Review',
    type: 'AI',
    tone: 'warm',
  },
  {
    name: 'Codex',
    role: 'Code Production',
    text: '负责前端搭建、代码修改和调试，把页面想法变成可运行、可预览的作品。',
    footer: 'Frontend / Refactor / Auto',
    type: 'AI',
    tone: 'mono',
  },
  {
    name: 'Gemini',
    role: 'Research Review',
    text: '处理文本批量整理、翻译、纪要、摘要和多角度判断，适合资料消化与复核。',
    footer: 'Copy / Translate / Research',
    type: 'AI',
    tone: 'soft',
  },
  {
    name: 'Obsidian',
    role: 'Knowledge System',
    text: '黑曜石笔记用于沉淀知识结构、项目复盘、Prompt 案例和个人方法论。',
    footer: 'Notes / Graph / Archive',
    type: 'TOOL',
    tone: 'dark',
  },
  {
    name: 'Hermes',
    role: 'Prompt Assistant',
    text: '辅助提示词组织、语义打磨和任务拆解，让复杂需求更快变成可执行指令。',
    footer: 'Prompt / Structure / Polish',
    type: 'AI',
    tone: 'paper',
  },
  {
    name: 'LibTV',
    role: 'AIGC Pipeline',
    text: '用于 AIGC 全流程制作，从模型、素材、风格参考到图像生成与内容验证。',
    footer: 'AIGC / Pipeline / Production',
    type: 'AI',
    tone: 'red',
  },
  {
    name: 'VS Code',
    role: 'Workspace',
    text: '写 prompt、文案和代码的工作台，也是我把 AI 想法落成页面和工具的地方。',
    footer: 'Prompt / Code / Build',
    type: 'TOOL',
    tone: 'blue',
  },
  {
    name: 'GitHub',
    role: 'Archive Publish',
    text: '沉淀版本、插件和自动化能力，让项目有记录、可回滚、能持续迭代。',
    footer: 'Version / Skills / Deploy',
    type: 'TOOL',
    tone: 'ink',
  },
]

const contactItems = [
  { label: 'EMAIL', value: '229325956@qq.com', href: 'mailto:229325956@qq.com' },
  { label: 'PHONE', value: '13935419707', href: 'tel:13935419707' },
  { label: 'WECHAT', value: 'ht229325956' },
  { label: 'EDUCATION', value: '中北大学' },
  { label: 'MAJOR', value: '电子信息工程' },
]

function ContourBackground() {
  return <div className="contour-bg" aria-hidden="true" />
}

function DynamicBackground() {
  return <div className="global-dynamic-bg" aria-hidden="true" />
}

function App() {
  const rootRef = useRef<HTMLElement | null>(null)
  const capabilityRef = useRef<HTMLElement | null>(null)
  const [activeCapability, setActiveCapability] = useState(0)
  const current = capabilities[activeCapability]

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    ScrollTrigger.config({ ignoreMobileResize: true })

    const ctx = gsap.context(() => {
      const titleEase = 'power4.out'
      const calmEase = 'power3.out'

      gsap.set('.site-header', { autoAlpha: 0, y: -96 })
      gsap.set('.hero-kicker, .hero-statement, .hero-actions, .hero-play, .hero-caption, .hero-role, .scroll-note', {
        autoAlpha: 0,
      })
      gsap.set('.hero-name .line-mask > span', {
        scaleY: 0.58,
        transformOrigin: '50% 100%',
        yPercent: 112,
      })

      gsap
        .timeline({ defaults: { ease: titleEase } })
        .to('.site-header', { autoAlpha: 1, duration: 0.9, y: 0 })
        .fromTo(
          '.hero-kicker',
          { clipPath: 'inset(0 100% 0 0)', y: 32 },
          { autoAlpha: 1, clipPath: 'inset(0 0% 0 0)', duration: 1.1, y: 0 },
          '-=0.3',
        )
        .to(
          '.hero-name .line-mask > span',
          {
            duration: 1.35,
            scaleY: 1,
            stagger: 0.12,
            yPercent: 0,
          },
          '-=0.78',
        )
        .fromTo(
          '.hero-statement',
          { clipPath: 'inset(0 0 100% 0)', y: 42 },
          { autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.08, y: 0 },
          '-=0.72',
        )
        .fromTo(
          '.hero-actions',
          { y: 30 },
          { autoAlpha: 1, duration: 0.9, y: 0 },
          '-=0.62',
        )
        .fromTo(
          '.hero-play',
          { scale: 0.72, rotate: -8 },
          { autoAlpha: 1, duration: 1, rotate: 0, scale: 1 },
          '-=0.74',
        )
        .fromTo(
          '.hero-role, .scroll-note, .hero-caption',
          { y: 24 },
          { autoAlpha: 1, duration: 0.92, stagger: 0.08, y: 0 },
          '-=0.65',
        )

      gsap.utils.toArray<HTMLElement>('[data-reveal-section]').forEach((section) => {
        const motion = section.dataset.motion
        const title = section.querySelector<HTMLElement>('[data-reveal-title]')
        const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-reveal-card]'))
        const parallax = section.querySelector<HTMLElement>('[data-parallax]')
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 68%',
            once: true,
          },
        })

        if (motion === 'contact') {
          if (title) {
            timeline.fromTo(
              title,
              { autoAlpha: 0, immediateRender: false, scale: 0.985, y: 48 },
              { autoAlpha: 1, duration: 0.82, ease: calmEase, immediateRender: false, scale: 1, y: 0 },
            )
          }

          if (cards.length) {
            timeline.fromTo(
              cards,
              { autoAlpha: 0, immediateRender: false, y: 28 },
              {
                autoAlpha: 1,
                duration: 0.64,
                ease: 'power2.out',
                immediateRender: false,
                stagger: 0.06,
                y: 0,
              },
              title ? '-=0.34' : 0,
            )
          }

          return
        }

        if (title) {
          const titleFrom =
            motion === 'projects'
              ? { autoAlpha: 0, clipPath: 'inset(0 0 0 100%)', scaleX: 1.16, x: 190 }
            : motion === 'collaborators'
                ? { autoAlpha: 0, scale: 1.14, y: 76 }
                : { autoAlpha: 0, clipPath: 'inset(0 0 100% 0)', scaleY: 0.74, y: 120 }

          timeline.fromTo(
            title,
            {
              ...titleFrom,
              immediateRender: false,
              transformOrigin: '50% 100%',
            },
            {
              autoAlpha: 1,
              clipPath: 'inset(0 0 0% 0)',
              duration: motion === 'collaborators' ? 1.25 : 1.18,
              ease: titleEase,
              force3D: true,
              immediateRender: false,
              scale: 1,
              scaleX: 1,
              scaleY: 1,
              x: 0,
              y: 0,
            },
          )
        }

        if (cards.length) {
          const cardFrom =
            motion === 'projects'
              ? { autoAlpha: 0, rotateX: 7, transformPerspective: 900, y: 110 }
              : motion === 'collaborators'
                ? {
                    autoAlpha: 0,
                    rotateZ: (index: number) => (index % 2 === 0 ? -2 : 2),
                    x: (index: number) => (index % 2 === 0 ? -72 : 72),
                    y: 70,
                  }
                : { autoAlpha: 0, x: -76 }

          timeline.fromTo(
            cards,
            {
              ...cardFrom,
              immediateRender: false,
              transformOrigin: '50% 100%',
            },
            {
              autoAlpha: 1,
              duration: motion === 'projects' ? 1.16 : 1.05,
              ease: calmEase,
              force3D: true,
              immediateRender: false,
              rotateX: 0,
              rotateZ: 0,
              stagger: motion === 'contact' ? 0.08 : 0.13,
              x: 0,
              y: 0,
            },
            title ? '-=0.55' : 0,
          )
        }

        if (parallax) {
          gsap.to(parallax, {
            ease: 'none',
            scrollTrigger: {
              end: 'bottom top',
              scrub: 0.8,
              start: 'top bottom',
              trigger: section,
            },
            yPercent: motion === 'capabilities' ? -10 : -7,
          })
        }
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const section = capabilityRef.current
    if (!section) return

    section.style.setProperty('--progress', (activeCapability / (capabilities.length - 1)).toFixed(4))
    section.style.setProperty('--local', '0.42')
  }, [activeCapability])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveCapability((currentIndex) => (currentIndex + 1) % capabilities.length)
    }, 4200)

    return () => {
      window.clearInterval(timer)
    }
  }, [])

  return (
    <main className="page-shell" ref={rootRef}>
      <DynamicBackground />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="YHT home">
          <span className="brand-mark">Y</span>
          <span>
            <strong>YHT</strong>
            <small>AI 训练师</small>
          </span>
        </a>
        <div className="header-nav-shell">
          <GooeyNav items={navItems} />
        </div>
      </header>

      <section className="hero page-section" id="top">
        <ContourBackground />
        <div className="hero-content">
          <p className="hero-kicker">AI DATA TRAINING / MODEL EVALUATION / CONTENT WORKFLOW</p>
          <h1 className="hero-name" aria-label="杨皓天">
            <span className="line-mask">
              <span>杨皓天</span>
            </span>
          </h1>
          <p className="hero-statement">以数据秩序与模型判断，构建可落地的 AI 能力系统。</p>
          <div className="hero-actions">
            <a className="hero-button hero-button-primary" href="#projects">
              查看项目
            </a>
            <a className="hero-button hero-button-ghost" href="mailto:229325956@qq.com">
              229325956@qq.com
            </a>
          </div>
        </div>
        <a className="hero-play" href="#capabilities" aria-label="查看能力系统">
          <span />
        </a>
        <div className="hero-role">
          <span>定位</span>
          <strong>AI 数据训练 / 模型评测</strong>
        </div>
        <p className="hero-caption">无限进化</p>
        <span className="hero-dot" aria-hidden="true" />
        <span className="scroll-note">Scroll</span>
      </section>

      <section
        className={`capability-section scene-${activeCapability}`}
        data-motion="capabilities"
        data-reveal-section
        id="capabilities"
        ref={capabilityRef}
      >
        <div className="capability-stage">
          <ContourBackground />
          <aside className="capability-menu" data-reveal-card>
            {capabilities.map((item, index) => (
              <button
                className={index === activeCapability ? 'active' : ''}
                key={item.label}
                type="button"
                onClick={() => setActiveCapability(index)}
              >
                {item.label}
              </button>
            ))}
          </aside>

          <div className="capability-copy" data-reveal-card key={`${current.label}-copy`}>
            <small>{current.metric}</small>
            <h2>{current.subtitle}</h2>
            <p>{current.text}</p>
          </div>

          <div className="capability-visual" data-parallax>
            <div className={`capability-symbol ${current.shape}`} />
            <div className="signal-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <h3 data-reveal-title key={current.title}>
              {current.title}
            </h3>
          </div>
        </div>
      </section>

      <section className="projects-section page-section" data-motion="projects" data-reveal-section id="projects">
        <ContourBackground />
        <header className="section-title">
          <span>02 / 项目案例</span>
          <h2 data-reveal-title>来自真实 AI 训练任务的项目沉淀。</h2>
        </header>
        <div className="project-track">
          {projects.map((item) => (
            <BorderGlow
              animated={item.index === '03'}
              className="glass-card project-card"
              colors={['#df6842', '#f6b494', '#232b2f']}
              data-reveal-card
              glowColor="17 76 66"
              key={item.index}
            >
              <span>{item.meta}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </BorderGlow>
          ))}
        </div>
      </section>

      <section
        className="collaborators-section page-section"
        data-motion="collaborators"
        data-reveal-section
        id="collaborators"
      >
        <ContourBackground />
        <header className="center-title">
          <h2 data-reveal-title>Collaborators</h2>
          <p>我不是一个人在工作，这是我和工具之间的分工。</p>
          <span>[ AI PARTNERS + CRAFT TOOLS ]</span>
        </header>
        <div className="collaborator-grid">
          {collaborators.map(({ name, role, text, footer, type, tone }) => (
            <BorderGlow
              className={`glass-card collaborator-card tone-${tone}`}
              colors={type === 'AI' ? ['#df6842', '#f4a98a', '#6e6af1'] : ['#242421', '#f1d0bd', '#4d96d8']}
              data-reveal-card
              fillOpacity={0.2}
              glowColor={type === 'AI' ? '18 78 66' : '205 72 64'}
              key={name}
            >
              <BrandIcon name={name} />
              <b>[{type}]</b>
              <h3>{name}</h3>
              <small>{role}</small>
              <p>{text}</p>
              <footer>{footer}</footer>
            </BorderGlow>
          ))}
        </div>
      </section>

      <section className="contact-section page-section" data-motion="contact" data-reveal-section id="contact">
        <ContourBackground />
        <h2 data-reveal-title>一起把想法做成作品。</h2>
        <div className="contact-list">
          {contactItems.map((item) => (
            <a data-reveal-card href={item.href ?? '#top'} key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
