const fs = require('fs');

const filtersHTML = `
<button class="rounded-full bg-primary px-6 py-2 text-sm font-bold text-background-dark">All Projects</button>
<button class="rounded-full border border-primary/20 px-6 py-2 text-sm font-medium text-slate-400 hover:border-primary/50 hover:text-slate-100 transition-all">Website Design</button>
<button class="rounded-full border border-primary/20 px-6 py-2 text-sm font-medium text-slate-400 hover:border-primary/50 hover:text-slate-100 transition-all">App Design</button>
<button class="rounded-full border border-primary/20 px-6 py-2 text-sm font-medium text-slate-400 hover:border-primary/50 hover:text-slate-100 transition-all">Poster Design</button>
<button class="rounded-full border border-primary/20 px-6 py-2 text-sm font-medium text-slate-400 hover:border-primary/50 hover:text-slate-100 transition-all">Social Media Design</button>
<button class="rounded-full border border-primary/20 px-6 py-2 text-sm font-medium text-slate-400 hover:border-primary/50 hover:text-slate-100 transition-all">Logo Design</button>
<button class="rounded-full border border-primary/20 px-6 py-2 text-sm font-medium text-slate-400 hover:border-primary/50 hover:text-slate-100 transition-all">Product Advertisement</button>
`;

const portItems = [
    { title: "E-Commerce Re-imagined", cat: "Website Design", desc: "A sleek modern web design for a luxury e-commerce platform.", img:"url('https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800&auto=format&fit=crop')" },
    { title: "Fintech Mobile App", cat: "App Design", desc: "Intuitive finance tracking app with dark-mode aesthetic.", img:"url('https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=800&auto=format&fit=crop')" },
    { title: "Summer Festival Poster", cat: "Poster Design", desc: "Vibrant and engaging poster for an upcoming music festival.", img:"url('https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?q=80&w=800&auto=format&fit=crop')" },
    { title: "Brand Social Media Kit", cat: "Social Media Design", desc: "Cohesive Instagram and Facebook assets for a lifestyle brand.", img:"url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop')" },
    { title: "Minimalist Studio Logo", cat: "Logo Design", desc: "Clean, memorable vector logo design for a creative studio.", img:"url('https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop')" },
    { title: "Tech Product Launch Ad", cat: "Product Advertisement", desc: "High-impact digital advertisement for a new smart device.", img:"url('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop')" }
];

const gridHTML = portItems.map(item => `
    <div class="group flex flex-col gap-6">
        <div class="overflow-hidden rounded-2xl bg-slate-800 transition-all group-hover:shadow-[0_20px_50px_rgba(182,139,99,0.15)]">
            <div class="aspect-[16/10] w-full bg-center bg-cover transition-transform duration-700 group-hover:scale-105" data-alt="${item.title}" style="background-image: ${item.img};">
            </div>
        </div>
        <div class="flex flex-col gap-2 px-2">
            <div class="flex items-center justify-between">
                <h3 class="text-2xl font-bold text-white group-hover:text-primary transition-colors">${item.title}</h3>
                <span class="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-all">arrow_outward</span>
            </div>
            <p class="text-sm font-semibold uppercase tracking-widest text-primary/60">${item.cat}</p>
            <p class="text-slate-400 leading-relaxed">${item.desc}</p>
        </div>
    </div>
`).join('\\n');

const file = 'portfolio.html';
if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');

    // Replace filters
    const filterRegex = /<div class="flex flex-wrap items-center gap-4 border-b border-primary\/10 pb-6">.*?<\/div>\s*<\/section>/is;
    content = content.replace(filterRegex, `<div class="flex flex-wrap items-center gap-4 border-b border-primary/10 pb-6">\\n${filtersHTML}\\n</div>\\n</section>`);

    // Replace grid
    const gridRegex = /<div class="grid grid-cols-1 gap-8 md:grid-cols-2">.*?<\/div>\s*<\/section>/is;
    content = content.replace(gridRegex, `<div class="grid grid-cols-1 gap-8 md:grid-cols-2">\\n${gridHTML}\\n</div>\\n</section>`);

    fs.writeFileSync(file, content, 'utf8');
    console.log('Portfolio updated');
}
