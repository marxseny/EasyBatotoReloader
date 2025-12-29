/**
 * Easy Batoto Reloader - Content Script
 * Otimizado pelo Chrome Extension Guru
 */

(function() {
    const fixImages = () => {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            // Verifica se a imagem contém o padrão problemático
            if (img.src.includes('//k') && img.src.includes('.mb')) {
                // Aplica a política de no-referrer para evitar bloqueio de hotlink
                img.referrerPolicy = "no-referrer";
                // Realiza a troca do subdomínio
                const newSrc = img.src.replace('//k', '//n');
                
                // Só atualiza se for diferente para evitar loops de renderização
                if (img.src !== newSrc) {
                    img.src = newSrc;
                }
            }
        });
    };

    // 1. Execução imediata ao carregar a página
    fixImages();

    // 2. Observador de mutação (MutationObserver)
    // Melhora a performance em relação ao setInterval, agindo apenas quando o DOM muda
    const observer = new MutationObserver((mutations) => {
        mutations.forEach(() => {
            fixImages();
        });
    });

    // Configura o observador para monitorar novos elementos no corpo da página
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // 3. Fallback: Mantemos um intervalo mais lento apenas por segurança para casos de carregamento dinâmico complexo
    setInterval(fixImages, 3000);
})();