const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);

const tools = $('.tools');
const input = $('.tools input');
const regions = $('.regions');
const suggest = $('.suggest');
const total = $('[data-total]');
const sheet = $('.sheet');

/* Compare words without accents, capitals or punctuation: "Sông Cái" is found by "song cai". */
const words = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/['’.]/g, '').split(/[^a-z0-9]+/).filter(Boolean);

const gins = [...document.querySelectorAll('.gin')].map((tile) => ({
    tile,
    name: tile.dataset.name,
    region: tile.dataset.region,
    nameWords: words(tile.dataset.name),
    allWords: words(tile.dataset.search),
    photo: tile.querySelector('.stand img'),
}));

/* The page asks for photos as big as they look in the rows; the larger layouts need larger ones. */
for (const { photo } of gins) if (photo) photo.dataset.small = photo.sizes;

/* Places and types can be suggested too: "itali" leads to "Italy". */
const terms = [...new Set([...document.querySelectorAll('.wall [data-terms]')]
    .flatMap(({ dataset }) => dataset.terms.split(/, |\|/)).filter(Boolean))];

/* Search ------------------------------------------------------------------ */

/* Every word typed must start a word of the gin, in any order. */
const matches = (gin, query) => query.every((q) => gin.allWords.some((word) => word.startsWith(q)));

/* Number of typing mistakes between two words: wrong, missing, extra or swapped letters. */
function mistakes(a, b) {
    let before = [];
    let last = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
        const row = [i];
        for (let j = 1; j <= b.length; j++) {
            row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
        }
        before = last;
        last = row;
    }
    return last[b.length];
}

/* 0 is identical, 1 is nothing in common. The start of a longer word counts too ("hendrx"). */
function difference(typed, word) {
    const whole = mistakes(typed, word) / Math.max(typed.length, word.length);
    if (word.length <= typed.length) return whole;
    return Math.min(whole, mistakes(typed, word.slice(0, typed.length)) / typed.length + 0.05);
}

const common = new Set(['the', 'and', 'of', 'dry', 'premium']);

/* The gin names, places and types that look most like what was typed. */
function closest(query) {
    const useful = query.filter((word) => !common.has(word));
    if (!useful.length) return [];
    const joined = useful.join('');
    const compare = (candidate) => {
        /* Word by word, then with the spaces removed ("sip smith", "pink47"). */
        const each = useful.map((q) => Math.min(...candidate.map((word) => difference(q, word))));
        const runs = candidate.flatMap((_, i) => [1, 2, 3].map((n) => candidate.slice(i, i + n).join('')));
        return Math.min(each.reduce((sum, d) => sum + d, 0) / each.length, ...runs.map((run) => difference(joined, run)));
    };
    return [
        ...gins.map((gin) => ({ text: gin.name, score: compare(gin.nameWords) })),
        ...terms.map((term) => ({ text: term, score: compare(words(term)) + 0.01 })),
    ].filter(({ score }) => score <= 0.42)
        .sort((a, b) => a.score - b.score)
        .filter(({ score }, i, all) => score <= all[0].score + 0.12)
        .slice(0, 4)
        .map(({ text }) => text);
}

/* What is on the wall ----------------------------------------------------- */

function show(list) {
    const visible = new Set(list);
    for (const gin of gins) gin.tile.hidden = !visible.has(gin);
    total.textContent = `${list.length} ${list.length === 1 ? 'gin' : 'gins'}`;
}

function pressRegion(name) {
    for (const button of regions.children) button.setAttribute('aria-pressed', button.dataset.region === name);
}

function search() {
    const typed = input.value.trim();
    const query = words(typed).filter((word) => word !== 'gin' && word !== 'gins');
    pressRegion('');
    suggest.replaceChildren();
    if (!query.length) return show(gins);

    const found = gins.filter((gin) => matches(gin, query));
    if (found.length) return show(found);

    const near = closest(query);
    show(gins.filter((gin) => near.some((text) => matches(gin, words(text).filter((word) => word !== 'gin')))));
    const message = document.createElement('p');
    message.textContent = near.length ? `No “${typed}” here. Did you mean:` : `No “${typed}” here. Try a shorter word, a country or a type.`;
    const options = document.createElement('div');
    for (const text of near) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = text;
        button.addEventListener('click', () => { input.value = text; search(); });
        options.append(button);
    }
    suggest.append(message, options);
}

input.addEventListener('input', search);
/* The search key puts the phone keyboard away. */
input.addEventListener('keydown', (event) => { if (event.key === 'Enter') input.blur(); });

regions.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const name = button.dataset.region;
    input.value = '';
    suggest.replaceChildren();
    pressRegion(name);
    show(name ? gins.filter((gin) => gin.region === name) : gins);
});

/* Layout ------------------------------------------------------------------ */

const viewButtons = [...document.querySelectorAll('.views button')];

function setView(view) {
    /* Keep the gin at the top of the screen in place when the layout changes. */
    const edge = tools.getBoundingClientRect().bottom;
    const current = gins.find(({ tile }) => !tile.hidden && tile.getBoundingClientRect().bottom > edge + 40);
    const scrolled = current && current.tile.getBoundingClientRect().top < edge;
    root.dataset.view = view;
    for (const { photo } of gins) if (photo) photo.sizes = view === 'single' ? photo.dataset.large : photo.dataset.small;
    for (const button of viewButtons) button.setAttribute('aria-pressed', button.dataset.view === view);
    if (scrolled) window.scrollBy(0, current.tile.getBoundingClientRect().top - tools.getBoundingClientRect().bottom);
}

for (const button of viewButtons) {
    button.addEventListener('click', () => {
        setView(button.dataset.view);
        try { localStorage.setItem('gin-view', button.dataset.view); } catch { /* private browsing */ }
    });
}

/* Details of one gin ------------------------------------------------------ */

$('.wall').addEventListener('click', (event) => {
    const open = event.target.closest('.open');
    if (!open) return;
    const copy = open.closest('.gin').cloneNode(true);
    copy.querySelector('.open').remove();
    for (const photo of copy.querySelectorAll('img')) photo.sizes = photo.dataset.large;
    sheet.querySelector('[data-content]').replaceChildren(copy);
    sheet.showModal();
    sheet.scrollTop = 0;
});

sheet.addEventListener('click', (event) => {
    if (event.target === sheet || event.target.closest('.close')) sheet.close();
});

setView(root.dataset.view === 'single' ? 'single' : 'grid');
tools.hidden = false;
regions.hidden = false;
