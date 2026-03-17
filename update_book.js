const fs = require('fs');

const services = [
    "Web Development", "App Development", "WordPress Websites", "Portfolio Websites", 
    "Theme Development", "Poster Design", "Thumbnail Design", "Image Editing", 
    "Video Editing", "Logo Design", "CV / Resume Design", "Project Design", 
    "Company Profile Design", "Digital Marketing", "SEO (Homepage + Full)", 
    "SEO Content Writing", "Article Writing", "Blog Writing", "Facebook Ads Campaigns", 
    "Instagram Ads Campaigns", "Facebook Business Setup", "LinkedIn Business Setup", 
    "Social Media Post Creation", "Product Description Writing", "Data Entry", 
    "Digital Product Creation", "AI Design"
];

const selectOptionsHTML = services.map(s => `<option class="bg-background-dark" value="${s}">${s}</option>`).join('\\n');

const file = 'book.html';
if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');

    // Replace the select options for Service Type
    const serviceSelectRegex = /<select class="w-full h-14 px-5 bg-white\/5 border border-white\/10 rounded-xl text-white appearance-none focus:ring-2 focus:ring-primary\/50 focus:border-primary transition-all outline-none cursor-pointer">.*?<\/select>/is;
    const newSelect = `<select id="service-select" required class="w-full h-14 px-5 bg-white/5 border border-white/10 rounded-xl text-white appearance-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all outline-none cursor-pointer">\\n<option class="bg-background-dark" value="" disabled selected>Select a Service</option>\\n${selectOptionsHTML}\\n</select>`;
    content = content.replace(serviceSelectRegex, newSelect);

    // Give form an ID 
    content = content.replace('<form class="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm shadow-2xl">', '<form id="book-form" class="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm shadow-2xl">');
    content = content.replace('type="submit">', 'type="submit" id="submit-btn" >');

    // Add form submission logic script near the bottom
    const scriptRegex = /<\/body>/;
    const mockSubmitScript = `
    <script>
        document.getElementById('book-form')?.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = document.getElementById('submit-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Processing...';
            
            setTimeout(() => {
                const formContainer = this;
                formContainer.innerHTML = '<div class="col-span-1 md:col-span-2 flex flex-col items-center text-center py-10"><span class="material-symbols-outlined text-green-500 text-6xl mb-6">check_circle</span><h3 class="text-3xl font-extrabold text-white mb-4">Your booking is successful.</h3><p class="text-slate-400 text-lg">Our team will contact you within 24 hours.</p></div>';
            }, 1000);
        });
    </script>
</body>`;
    
    content = content.replace(scriptRegex, mockSubmitScript);

    fs.writeFileSync(file, content, 'utf8');
    console.log('Booking form updated');
}
