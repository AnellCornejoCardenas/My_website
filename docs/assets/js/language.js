// Language switch. Order of preference: ?lang=es in the URL, the visitor's last choice,
// the browser language, and English otherwise.
(function() {

	var titles = {
		en: 'Anell Cornejo Cárdenas | Astrophysics',
		es: 'Anell Cornejo Cárdenas | Astrofísica'
	};

	function saved() {
		try { return localStorage.getItem('lang'); } catch (e) { return null; }
	}

	function apply(lang) {
		document.documentElement.lang = lang;
		document.title = titles[lang];
		document.querySelectorAll('[data-set-lang]').forEach(function(button) {
			button.setAttribute('aria-pressed', button.dataset.setLang === lang);
		});
	}

	var lang = [
		new URLSearchParams(location.search).get('lang'),
		saved(),
		(navigator.language || '').slice(0, 2)
	].find(function(l) { return titles.hasOwnProperty(l); }) || 'en';

	apply(lang);

	document.addEventListener('DOMContentLoaded', function() {
		apply(lang);
		document.querySelectorAll('[data-set-lang]').forEach(function(button) {
			button.addEventListener('click', function() {
				lang = button.dataset.setLang;
				try { localStorage.setItem('lang', lang); } catch (e) {}
				apply(lang);
			});
		});
	});

})();
