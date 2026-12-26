import { initHeader } from './header.js';
import { initTheme } from './theme.js';
import { initMenu } from './menu.js';
import { initSurveyForm } from './survey-form.js';
import { initMotion } from './motion.js';

initHeader(document.getElementById('header'));
initTheme(document.getElementById('theme'));
initMenu(document.getElementById('menu'), document.getElementById('nav'));
initSurveyForm(document.getElementById('survey'));
initMotion();
