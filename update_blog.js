const fs = require('fs');

const original_articles = [
    { title: "What is SEO and why businesses need it", cat: "SEO Strategy", desc: "Understanding the foundations of Search Engine Optimization and how it drives long-term organic growth for modern enterprises.", date: "May 18, 2024", img: "url('https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?q=80&w=800&auto=format&fit=crop')" },
    { title: "Benefits of professional website design", cat: "Web Design", desc: "Why investing in a bespoke, high-performance website is the single most important digital decision your business will make.", date: "May 14, 2024", img: "url('https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800&auto=format&fit=crop')" },
    { title: "How digital marketing grows a business", cat: "Digital Marketing", desc: "A comprehensive look at omnichannel marketing strategies and their direct impact on scaling revenue and brand visibility.", date: "May 10, 2024", img: "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop')" },
    { title: "Importance of logo and branding", cat: "Branding", desc: "A logo is more than just a visual mark. Explore how cohesive branding builds trust, recognition, and lasting customer loyalty.", date: "May 02, 2024", img: "url('https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=800&auto=format&fit=crop')" },
    { title: "How AI design is transforming marketing", cat: "AI Design", desc: "Leveraging generative AI to create hyper-personalized, dynamically adapting visual assets that out-perform traditional static media.", date: "April 28, 2024", img: "url('https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop')" }
];

const generateArticleHTML = (article) => `
    <div class="flex flex-col group cursor-pointer">
        <div class="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-slate-800">
            <div class="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" data-alt="${article.title}" style="background-image: ${article.img};"></div>
            <div class="absolute top-4 left-4">
                <span class="px-3 py-1 rounded-lg bg-background-dark/80 backdrop-blur-md text-primary text-[10px] font-bold uppercase tracking-wider">${article.cat}</span>
            </div>
        </div>
        <div class="flex flex-col flex-1">
            <h3 class="text-xl font-bold text-slate-100 mb-3 group-hover:text-primary transition-colors">${article.title}</h3>
            <p class="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">${article.desc}</p>
            <div class="mt-auto flex items-center justify-between">
                <span class="text-xs font-medium text-slate-500 italic">${article.date}</span>
                <button class="p-2 rounded-full border border-white/10 text-slate-400 group-hover:bg-primary group-hover:text-background-dark group-hover:border-primary transition-all">
                    <span class="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
            </div>
        </div>
    </div>
`;

const file = 'blog.html';
if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');

    const gridHTML = original_articles.map(generateArticleHTML).join('\\n');

    const gridRegex = /<section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">.*?<\/section>/is;
    
    // The original file has a featured article above the grid. We will leave the featured article as is and just replace the grid.
    content = content.replace(gridRegex, `<section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">\\n${gridHTML}\\n</section>`);

    // Standardize footer linking
    const footerLinkRegex = /<div class="flex gap-6">.*?<\/div>\s*<\/div>\s*<\/div>\s*<\/footer>/is;
    const standardFooterLinks = `<div class="flex gap-6">\\n<a class="text-slate-500 hover:text-primary transition-colors" href="https://www.facebook.com/profile.php?id=61571233842198" target="_blank"><span class="material-symbols-outlined">facebook</span></a>\\n<a class="text-slate-500 hover:text-primary transition-colors" href="https://www.linkedin.com/in/syed-safil-ab2560342/" target="_blank"><span class="material-symbols-outlined">business_center</span></a>\\n<a class="text-slate-500 hover:text-primary transition-colors" href="#" target="_blank"><span class="material-symbols-outlined">photo_camera</span></a>\\n</div>\\n</div>\\n</div>\\n</footer>`;
    content = content.replace(footerLinkRegex, standardFooterLinks);

    fs.writeFileSync(file, content, 'utf8');
    console.log('Blog updated');
}
