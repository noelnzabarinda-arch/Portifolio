import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { portfolio } from '../data/portfolio.js'

const links = [['Home', 'home'], ['About', 'about'], ['Projects', 'projects'], ['Skills', 'skills'], ['Experience', 'experience'], ['Contact', 'contact']]

export default function Navbar() {
	const [scrolled, setScrolled] = useState(false)
	const [open, setOpen] = useState(false)
	const [activeSection, setActiveSection] = useState('home')

	useEffect(() => {
		const update = () => setScrolled(window.scrollY > 24)
		update()
		window.addEventListener('scroll', update, { passive: true })
		return () => window.removeEventListener('scroll', update)
	}, [])

	useEffect(() => {
		document.body.classList.toggle('menu-open', open)
		return () => document.body.classList.remove('menu-open')
	}, [open])

	useEffect(() => {
		const sections = links.map(([, id]) => document.getElementById(id)).filter(Boolean)
		const observer = new IntersectionObserver((entries) => {
			const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
			if (visible) setActiveSection(visible.target.id)
		}, { rootMargin: '-20% 0px -55%', threshold: [0.05, 0.25, 0.5] })
		sections.forEach((section) => observer.observe(section))
		return () => observer.disconnect()
	}, [])

	const navigate = (event, id) => {
		event.preventDefault()
		setOpen(false)
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
		window.history.replaceState({}, '', `#${id}`)
	}

	return (
		<header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
			<a className="wordmark" href="#home" onClick={(event) => navigate(event, 'home')} aria-label={`${portfolio.name}, home`}>
				<span className="wordmark-logo"><img src="/logo.svg" alt="" width="38" height="38" /></span>
				<span className="wordmark-name">{portfolio.name}</span>
			</a>
			<nav className={`desktop-nav${open ? ' nav-open' : ''}`} aria-label="Main navigation">
				{links.map(([label, id], index) => (
					<a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'page' : undefined} onClick={(event) => navigate(event, id)}>
						<span className="nav-index">0{index + 1}</span>{label}
					</a>
				))}
			</nav>
			<a className="header-availability" href={`mailto:${portfolio.email}`}><span className="status-dot" /> {portfolio.availability} <ArrowUpRight size={13} aria-hidden="true" /></a>
			<button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
		</header>
	)
}
