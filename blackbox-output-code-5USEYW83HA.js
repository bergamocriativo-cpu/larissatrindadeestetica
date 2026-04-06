// ============================================
// SCRIPT COMPLETO - SITE LARISSA TRINDADE
// ============================================

// 1. MENU MOBILE (HAMBURGUER)
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 2. FAQ ACORDION (EXPANDIR/CONTRAIR)
document.querySelectorAll('.faq-question').forEach(item => {
    item.addEventListener('click', () => {
        const answer = item.nextElementSibling;
        const icon = item.querySelector('i');
        
        // Toggle resposta
        if (answer.style.display === 'block') {
            answer.style.display = 'none';
            icon.style.transform = 'rotate(0deg)';
        } else {
            // Fecha outros FAQs abertos
            document.querySelectorAll('.faq-answer').forEach(other => {
                other.style.display = 'none';
            });
            document.querySelectorAll('.faq-question i').forEach(otherIcon => {
                otherIcon.style.transform = 'rotate(0deg)';
            });
            
            // Abre este
            answer.style.display = 'block';
            icon.style.transform = 'rotate(180deg)';
        }
    });
});

// 3. FORMULÁRIO WHATSAPP (ENVIAR AUTO)
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.querySelector('input[type="text"]').value;
    const whatsapp = document.querySelector('input[type="tel"]').value;
    const procedimento = document.querySelector('select').value;
    const mensagem = document.querySelector('textarea').value;
    
    let texto = `Olá Larissa! 😊\n\n`;
    texto += `👤 Nome: ${nome}\n`;
    texto += `📱 WhatsApp: ${whatsapp}\n`;
    if (procedimento) texto += `💉 Interessada em: ${procedimento}\n`;
    if (mensagem) texto += `\n📝 Mensagem: ${mensagem}`;
    
    const url = `https://wa.me/5567999999999?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
    
    // Limpa formulário
    document.querySelector('.contact-form').reset();
    alert('✅ Mensagem enviada para WhatsApp!');
});

// 4. SMOOTH SCROLL (ROlagem suave)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 5. EFEITO NAVBAR (transparente → sólida)
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// 6. ANIMAÇÃO AO SCROLL (fade in)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observa cards e seções
document.querySelectorAll('.procedure-card, .difference-item, .about-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// 7. CALENDÁRIO INTERATIVO (clique para WhatsApp)
document.querySelectorAll('.calendar-day.available').forEach(day => {
    day.addEventListener('click', () => {
        const hora = day.textContent.trim();
        const message = `Olá Larissa! Gostaria de agendar para ${hora}. Qual procedimento? 😊`;
        window.open(`https://wa.me/5567999999999?text=${encodeURIComponent(message)}`, '_blank');
    });
});

// 8. ALERTA DE CARREGAMENTO
window.addEventListener('load', () => {
    // Pequeno delay para animações
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});