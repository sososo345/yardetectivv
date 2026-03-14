document.addEventListener('DOMContentLoaded', function() {
    
    // Кнопка "О нас"
    const onasButton = document.getElementById("onas");
    if (onasButton) {
        onasButton.addEventListener('click', function(e){
            e.preventDefault(); 
            window.open('description.html', '_blank');
        });
    }
    
    // Кнопка "Наши услуги"
    const uslugiButton = document.getElementById("uslugi");
    if (uslugiButton) {
        uslugiButton.addEventListener('click', function(e){
            e.preventDefault();
            window.open('uslugi.html', '_blank');
        });
    }
    
    // Кнопка "Поиск людей"
    const poiskButton = document.getElementById("poisk");
    if (poiskButton) {
        poiskButton.addEventListener('click', function(e){
            e.preventDefault();
            window.open('poisk.html', '_blank');
        });
    }
    
});
function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        window.onscroll = function() {
            scrollFunction();
        };

        function scrollFunction() {
            const btn = document.getElementById("scrollToTopBtn");
            if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
                btn.style.display = "block";
            } else {
                btn.style.display = "none";
            }
        }

onclick="document.getElementById('contacts').scrollIntoView({behavior: 'smooth'});"
