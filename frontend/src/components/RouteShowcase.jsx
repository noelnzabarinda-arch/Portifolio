import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

const routeData = {
	home: {
		kicker: 'Portfolio / 2026',
		title: 'IDEAS',
		accent: 'IN MOTION',
		words: ['DESIGN', 'CODE', 'LEARN', 'CREATE'],
		next: '/about',
		nextLabel: 'About me',
	},
	about: {
		kicker: 'Profile / Practice',
		title: 'CURIOUS',
		accent: 'BY DEFAULT',
		words: ['LISTEN', 'SHAPE', 'TEST', 'REFINE'],
		next: '/projects',
		nextLabel: 'Selected work',
	},
	projects: {
		kicker: 'Selected work / 04',
		title: 'MAKE',
		accent: 'IT CLEAR',
		words: ['RESEARCH', 'INTERFACE', 'SYSTEM', 'IMPACT'],
		next: '/skills',
		nextLabel: 'Skills and services',
	},
	skills: {
		kicker: 'Toolkit / Capabilities',
		title: 'TOOLS',
		accent: 'WITH PURPOSE',
		words: ['REACT', 'UX', 'MOTION', 'SYSTEM'],
		next: '/experience',
		nextLabel: 'My experience',
	},
	experience: {
		kicker: 'Journey / Milestones',
		title: 'BUILD',
		accent: 'WITH CONTEXT',
		words: ['LEARN', 'EXPLORE', 'SHIP', 'GROW'],
		next: '/contact',
		nextLabel: 'Start a project',
	},
	contact: {
		kicker: 'New project / Say hello',
		title: 'START',
		accent: 'A CONVERSATION',
		words: ['HELLO', 'IDEA', 'PLAN', 'BUILD'],
		next: '/',
		nextLabel: 'Back to home',
	},
}

export default function RouteShowcase({ route, onNavigate }) {
	const reduceMotion = useReducedMotion()
	const data = routeData[route] || routeData.home

	const navigate = (event) => {
		event.preventDefault()
		onNavigate(data.next)
	}

	return (
		<section className="route-showcase" aria-label={`${data.title} ${data.accent}`}>
			<div className="route-showcase-label"><span className="status-dot" />{data.kicker}</div>
			<motion.div
				className="route-type-stage"
				initial={reduceMotion ? false : { opacity: 0, y: 30, rotateX: 8 }}
				whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
				viewport={{ once: true, amount: 0.25 }}
				transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
			>
				<div className="route-type-grid" aria-hidden="true" />
				<div className="route-type-main">
					<span>{data.title}</span>
					<strong>{data.accent}</strong>
				</div>
				<div className="route-type-words" aria-hidden="true">
					{data.words.map((word, index) => <span key={word} style={{ '--word-index': index }}>{word}</span>)}
				</div>
			</motion.div>
			<a className="route-showcase-next" href={data.next} onClick={navigate}>
				<span>Continue</span><strong>{data.nextLabel}</strong><ArrowUpRight size={18} aria-hidden="true" />
			</a>
		</section>
	)
}
