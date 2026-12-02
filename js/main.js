// Small progressive enhancements. The page works fully without this file.

// 1. Cursor spotlight: move the radial gradient in .spotlight to follow the mouse.
if (window.matchMedia('(hover: hover)').matches) {
	const root = document.documentElement;
	window.addEventListener('pointermove', (e) => {
		root.style.setProperty('--spot-x', e.clientX + 'px');
		root.style.setProperty('--spot-y', e.clientY + 'px');
	}, { passive: true });
}

// 2. Highlight the sidebar nav link for the section currently on screen.
document.addEventListener('DOMContentLoaded', () => {
	const links = document.querySelectorAll('.side-nav a');
	const byId = {};
	links.forEach((a) => { byId[a.hash.slice(1)] = a; });

	const setActive = (id) => {
		links.forEach((a) => a.removeAttribute('aria-current'));
		if (byId[id]) byId[id].setAttribute('aria-current', 'true');
	};

	const observer = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) setActive(entry.target.id);
		});
	}, { rootMargin: '-30% 0px -60% 0px' });

	document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));

	// The last section is short, so it can never reach the observer's band. Mark it active at the page bottom.
	const sections = document.querySelectorAll('main section[id]');
	const last = sections[sections.length - 1];
	window.addEventListener('scroll', () => {
		if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) setActive(last.id);
	}, { passive: true });
});
