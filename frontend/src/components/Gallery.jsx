import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Braces, Figma, GitBranch, Terminal } from 'lucide-react'

const tools = [
	{ label: 'VS Code', detail: 'Frontend build', icon: Braces, shape: 'gallery-tall', code: 'editor.tsx' },
	{ label: 'Figma', detail: 'Interface design', icon: Figma, shape: 'gallery-wide', code: 'wireframe.fig' },
	{ label: 'Git', detail: 'Version control', icon: GitBranch, shape: 'gallery-square', code: 'main / feature' },
]

function GalleryTool({ tool, index, progress, reduceMotion }) {
	const offsets = [[0, 18], [0, -22], [0, 14]]
	const y = useTransform(progress, [0, 1], reduceMotion ? [0, 0] : offsets[index])
	const Icon = tool.icon
	return (
		<motion.article className={`gallery-tool ${tool.shape}`} style={{ y }} key={tool.label}>
			<div className="tool-window-bar"><span /><span /><span /><small>{tool.code}</small></div>
			<div className="tool-window-body"><Icon size={34} strokeWidth={1.35} aria-hidden="true" /><Terminal size={20} strokeWidth={1.35} aria-hidden="true" /></div>
			<footer><div><strong>{tool.label}</strong><span>{tool.detail}</span></div><span>0{index + 1}</span></footer>
		</motion.article>
	)
}

export default function Gallery() {
	const galleryRef = useRef(null)
	const reduceMotion = useReducedMotion()
	const { scrollYProgress } = useScroll({ target: galleryRef, offset: ['start end', 'end start'] })
	return (
		<section className="gallery-section section-pad" ref={galleryRef}>
			<div className="section-heading-row"><span className="mono-label">08 / OUTSIDE THE FRAME</span><span className="section-rule" /></div>
			<div className="gallery-heading"><h2>COLLECTED<br /><span>FRAGMENTS.</span></h2><p>The tools behind the work, from early interface decisions to production-ready code.</p></div>
			<div className="gallery-grid">
				{tools.map((tool, index) => <GalleryTool key={tool.label} tool={tool} index={index} progress={scrollYProgress} reduceMotion={reduceMotion} />)}
			</div>
		</section>
	)
}