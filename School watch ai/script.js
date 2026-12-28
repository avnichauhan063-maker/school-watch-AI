const menuButton = document.querySelector(".portfolio-menu-toggle");
const siteNav = document.querySelector(".portfolio-nav");
const themeButton = document.querySelector(".theme-toggle");
const portfolio = document.querySelector(".portfolio");

function closeMenu() {
	menuButton.setAttribute("aria-expanded", "false");
	menuButton.setAttribute("aria-label", "Open navigation");
	siteNav.classList.remove("is-open");
}

menuButton.addEventListener("click", () => {
	const isOpen = menuButton.getAttribute("aria-expanded") === "true";
	menuButton.setAttribute("aria-expanded", String(!isOpen));
	menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
	siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape") closeMenu();
});

const themeLabels = {
	dark: { label: "Switch to light mode", icon: "☼" },
	light: { label: "Switch to dark mode", icon: "☾" }
};

function setTheme(theme) {
	portfolio.dataset.theme = theme;
	themeButton.setAttribute("aria-label", themeLabels[theme].label);
	themeButton.title = themeLabels[theme].label;
	themeButton.querySelector("span").textContent = themeLabels[theme].icon;
}

let savedTheme = "dark";
try {
	savedTheme = localStorage.getItem("avni-portfolio-theme") || "dark";
} catch {
	// The default theme still works when browser storage is unavailable.
}
setTheme(savedTheme === "light" ? "light" : "dark");

themeButton.addEventListener("click", () => {
	const theme = portfolio.dataset.theme === "dark" ? "light" : "dark";
	setTheme(theme);
	try {
		localStorage.setItem("avni-portfolio-theme", theme);
	} catch {
		// Theme switching remains available for the current page view.
	}
});

document.querySelector("#portfolio-year").textContent = new Date().getFullYear();

const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
	backToTop.classList.toggle("is-visible", window.scrollY > 420);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
	const revealObserver = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("is-visible");
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.12 });
	revealElements.forEach((element) => revealObserver.observe(element));
} else {
	revealElements.forEach((element) => element.classList.add("is-visible"));
}

const projectDetails = {
	portfolio: {
		title: "Student Portfolio Website",
		text: "This portfolio is a learning project for practising semantic HTML, responsive CSS, and vanilla JavaScript. It introduces Avni and her current learning journey; it does not claim professional experience or completed client work."
	},
	schoolwatch: {
		title: "SchoolWatch AI",
		text: "SchoolWatch AI is a concept only, not a built or deployed product. The idea is to explore whether carefully designed AI tools could support safer, more supportive school communities. Any future version would need thoughtful research, privacy protections, and guidance from educators."
	},
	future: {
		title: "Future Projects",
		text: "There are no additional projects to show yet. As Avni learns new concepts and builds more, this space can grow with honest updates about what is in progress."
	}
};

const projectDialog = document.querySelector("#project-dialog");
document.querySelectorAll("[data-project]").forEach((button) => {
	button.addEventListener("click", () => {
		const details = projectDetails[button.dataset.project];
		document.querySelector("#dialog-title").textContent = details.title;
		document.querySelector("#dialog-description").textContent = details.text;
		projectDialog.showModal();
	});
});

document.querySelectorAll(".dialog-close, .dialog-done").forEach((button) => {
	button.addEventListener("click", () => projectDialog.close());
});

projectDialog.addEventListener("click", (event) => {
	if (event.target === projectDialog) projectDialog.close();
});

document.querySelectorAll("[data-social]").forEach((button) => {
	button.addEventListener("click", () => {
		document.querySelector(".social-message").textContent = `Add Avni’s ${button.dataset.social} profile URL here when it is ready.`;
	});
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
	event.preventDefault();
	const name = document.querySelector("#contact-name").value.trim();
	document.querySelector("#form-status").textContent = `Thanks, ${name}. Your message passed the form checks, but it has not been sent. Connect an email address or form service to enable delivery.`;
});