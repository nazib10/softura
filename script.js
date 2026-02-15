document.addEventListener('DOMContentLoaded', () => {
    // Dark Mode Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('softura-theme', isDark ? 'dark' : 'light');
    });

    // Check for saved theme
    if (localStorage.getItem('softura-theme') === 'dark') {
        body.classList.add('dark-mode');
    }

    // Scroll Reveal Logic
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal, .road-step').forEach(el => {
        observer.observe(el);
    });
});

// Logic Lab Function (Upgraded)
function runSofturaLogic() {
    const input = document.getElementById('logic-input').value.toLowerCase();
    const output = document.getElementById('logic-output');
    const btn = document.getElementById('run-btn');

    if (!input.trim()) {
        alert("Please enter a messy task to engineer.");
        return;
    }

    // Smart Keyword Detection
    let specificStep = "Optimizing Data Flow...";
    if (input.includes('email') || input.includes('mail')) specificStep = "Establishing Secure SMTP/API Bridge...";
    if (input.includes('sheet') || input.includes('excel')) specificStep = "Implementing CSV Logic Parser...";
    if (input.includes('site') || input.includes('web')) specificStep = "Refactoring Frontend Infrastructure...";
    if (input.includes('ai') || input.includes('chat')) specificStep = "Training Neural Intelligence Model...";

    btn.disabled = true;
    btn.innerText = "Engineering...";
    output.classList.remove('hidden');
    output.innerHTML = ''; // Clear old results

    const steps = [
        "Analyzing Workflow Architecture...",
        specificStep,
        "Injecting Softura Intelligence Layer...",
        "Architecture Validated."
    ];

    steps.forEach((text, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'logic-step';
        stepDiv.innerHTML = `<span>0${index + 1}</span> ${text}`;
        output.appendChild(stepDiv);

        setTimeout(() => {
            stepDiv.style.opacity = '1';
            stepDiv.style.transform = 'translateY(0)';

            if (index === steps.length - 1) {
                // Final Conversion Step
                setTimeout(() => {
                    const cta = document.createElement('div');
                    cta.className = 'logic-cta fade-in';
                    cta.innerHTML = `
                        <p>We found a 100% Automated path for this task.</p>
                        <a href="https://www.facebook.com/profile.php?id=61587344704887" class="btn-main">Get This Blueprint</a>
                    `;
                    output.appendChild(cta);
                    btn.innerText = "Solution Engineered 🟢";
                    btn.disabled = false;
                }, 800);
            }
        }, (index + 1) * 800);
    });
}
