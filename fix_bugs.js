const fs = require('fs');

// 1. Fix broken links across all pages
const files = ['index.html', 'services.html', 'portfolio.html', 'about.html', 'blog.html', 'contact.html', 'book.html'];

files.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');

        const replacements = [
            { old: /href="#"([^>]*)>Home<\/a>/g, new: 'href="index.html"$1>Home</a>' },
            { old: /href="#"([^>]*)>Services<\/a>/g, new: 'href="services.html"$1>Services</a>' },
            { old: /href="#"([^>]*)>Portfolio<\/a>/g, new: 'href="portfolio.html"$1>Portfolio</a>' },
            { old: /href="#"([^>]*)>About<\/a>/g, new: 'href="about.html"$1>About</a>' },
            { old: /href="#"([^>]*)>About Us<\/a>/g, new: 'href="about.html"$1>About Us</a>' },
            { old: /href="#"([^>]*)>Blog<\/a>/g, new: 'href="blog.html"$1>Blog</a>' },
            { old: /href="#"([^>]*)>Contact<\/a>/g, new: 'href="contact.html"$1>Contact</a>' },
            { old: /href="#"([^>]*)>Book Now<\/a>/g, new: 'href="book.html"$1>Book Now</a>' },
            
            // Footer links
            { old: /href="#"([^>]*)>Privacy Policy<\/a>/g, new: 'href="#"$1>Privacy Policy</a>' }, 
        ];

        replacements.forEach(r => {
            content = content.replace(r.old, r.new);
        });

        // 2. Fix literal '\\n' in portfolio.html
        if (file === 'portfolio.html') {
            content = content.replace(/\\n/g, '');
        }

        fs.writeFileSync(file, content, 'utf8');
    }
});

console.log('Fixed links and formatting issues.');
