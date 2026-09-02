/**
 * RAVENA STORE - SCRIPT PRINCIPAL
 * Este arquivo contém toda a interatividade do site.
 * Utiliza Vanilla JS (JavaScript puro) e padrão IIFE para isolar o escopo.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /**
     * 1. CONFIGURAÇÃO DO MENU MOBILE (HAMBURGUER)
     * Gerencia a abertura e fechamento do menu lateral em telas menores.
     */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Alterna a classe 'active' para abrir/fechar o menu e mudar o ícone
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navbar.classList.toggle('active');
    });

    // Fecha o menu mobile automaticamente ao clicar em qualquer link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navbar.classList.remove('active');
        });
    });

    /**
     * 2. EFEITO DE ROLAGEM NO CABEÇALHO (HEADER)
     * Reduz o tamanho do header e adiciona borda quando a página é rolada.
     */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /**
     * 3. HIGHLIGHT DINÂMICO DE LINKS NA NAVEGAÇÃO
     * Atualiza qual link do menu está "ativo" baseado na seção visível no momento.
     */
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            // Pega a posição do topo de cada seção (com compensação pro header)
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Se o scroll passou do terço superior da seção, define como atual
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        // Remove a classe 'active' de todos e adiciona no link correspondente
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /**
     * 4. ANIMAÇÕES DE SURGIMENTO (FADE-IN) COM INTERSECTION OBSERVER
     * Elementos com a classe .fade-in ganham a classe .visible quando entram na tela,
     * criando um efeito suave e premium de apresentação.
     */
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15, // O elemento precisa estar 15% visível para disparar
        rootMargin: "0px 0px -50px 0px" // Dispara um pouco antes de chegar na borda inferior
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return; // Se não está na tela, não faz nada
            } else {
                // Adiciona a classe que roda a transição CSS
                entry.target.classList.add('visible');
                // Para de observar depois que já apareceu (anima apenas uma vez)
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    // Aplica o observador a todos os elementos da lista
    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

});
