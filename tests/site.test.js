const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const pages = ['index.html', 'about.html', 'blog.html'];
const hero = () => read('index.html').match(/<section class="wrap hero"[\s\S]*?<\/section>/)[0];

test('no page loads the Tailwind CDN script', () => {
    pages.forEach(p => assert.ok(!read(p).includes('cdn.tailwindcss.com'), p));
});

test('every local stylesheet and image a page points to exists', () => {
    pages.forEach(p => {
        for (const [, ref] of read(p).matchAll(/(?:src|href)="((?!https?:|mailto:|tel:|#|\/)[^"#]+\.(?:css|js|svg|jpg|webp|png|ico))"/g)) {
            assert.ok(fs.existsSync(path.join(root, ref)), `${p}: ${ref}`);
        }
    });
});

test('About uses the site layout and shows the photo', () => {
    const about = read('about.html');
    assert.match(about, /class="wrap section split"/);
    assert.match(about, /<img src="profile\.webp"/);
    assert.match(about, /class="certs"/);
    assert.match(about, /class="mission"/);
});

test('About wording is fixed', () => {
    const about = read('about.html');
    ['peculiar', 'EDS- ECHO', ' -EDS', ' -HSD'].forEach(s => assert.ok(!about.includes(s), s));
});

test('blog paragraphs are spaced and the banner icon is gone', () => {
    assert.match(read('css/blog.css'), /:where\(\.prose\) p\s*\{\s*margin:\s*0 0 1em/);
    assert.ok(!read('blog.html').includes('fa-hand-holding-heart'));
    assert.match(read('blog.html'), /<main class="pt-8 pb-12">/);
});

test('home hero shows the photo and a short intro', () => {
    assert.match(hero(), /<img src="profile\.webp"/);
    const lead = hero().match(/<p class="lead">([\s\S]*?)<\/p>/)[1];
    assert.ok(lead.length <= 110, `lead is ${lead.length} characters`);
});

test('service pop-up is a native modal dialog', () => {
    assert.match(read('index.html'), /<dialog id="serviceModal"/);
    assert.match(read('script.js'), /\.showModal\(\)/);
});

test('photo files are small', () => {
    assert.ok(fs.statSync(path.join(root, 'profile.webp')).size < 200 * 1024);
    assert.ok(fs.statSync(path.join(root, 'profile.jpg')).size < 300 * 1024);
});
