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

const selectOptionsHTML = services.map(s => `<option value="${s}">${s}</option>`).join('\\n');

const file = 'contact.html';
if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');

    // Replace the select options
    const selectRegex = /<select class="w-full bg-slate-900\/50 border-slate-800 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none">.*?<\/select>/is;
    const newSelect = `<select id="service-select" required class="w-full bg-slate-900/50 border-slate-800 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none">\\n<option value="" disabled selected>Select a Service</option>\\n${selectOptionsHTML}\\n</select>`;
    content = content.replace(selectRegex, newSelect);

    // Give form an ID 
    content = content.replace('<form class="space-y-6">', '<form id="contact-form" class="space-y-6">');
    content = content.replace('type="submit">', 'type="submit" id="submit-btn" >');

    // Add form submission logic script
    const scriptRegex = /<\/body>/;
    const mockSubmitScript = `
    <script>
        document.getElementById('contact-form')?.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = document.getElementById('submit-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Sending...';
            
            setTimeout(() => {
                const formContainer = this.parentElement;
                formContainer.innerHTML = '<div class="glass-card p-12 text-center rounded-3xl border-primary/20"><span class="material-symbols-outlined text-green-500 text-6xl mb-4">check_circle</span><h3 class="text-2xl font-bold text-white mb-2">Message Sent!</h3><p class="text-slate-400">Thank you for reaching out. Our team will contact you within 24 hours.</p></div>';
            }, 1000);
        });
    </script>
</body>`;
    
    content = content.replace(scriptRegex, mockSubmitScript);

    fs.writeFileSync(file, content, 'utf8');
    console.log('Contact form updated');
}
