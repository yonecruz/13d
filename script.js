document.addEventListener('DOMContentLoaded', () => {
    const enterButton = document.getElementById('enter-button');
    const introScene = document.querySelector('.intro-scene');
    const mainContent = document.getElementById('main-content');
    const typedMessageElement = document.getElementById('typed-message');
    
    // **PERSONALIZA ESTE TEXTO:** La carta larga.
    const fullMessage = 
`Mi amor,
    
¡Feliz Cumpleaños! Este es el día en que el universo me dio a mi persona favorita.

Este álbum es mi regalo interactivo, un universo entero creado para ti. Eres mi refugio, mi héroe en nuestro propio Spider-Verse.

Quiero que sepas que eres mi todo. Gracias por cada risa, cada plan y por ser la persona más increíble. Hoy celebro tu vida, celebro quién eres, y celebro la suerte de compartir mi camino contigo.

Ahora, desliza y disfruta. ¡Te espera mucha interactividad!

Te adoro con cada fibra de mi ser,
Tu [Apodo cariñoso].`;

    const typingSpeed = 50; 

    // --- 1. Control de la Entrada y la Carta (Igual que antes) ---
    enterButton.addEventListener('click', () => {
        introScene.style.opacity = '0';
        introScene.style.transition = 'opacity 1s ease-out';

        setTimeout(() => {
            introScene.classList.add('hidden');
            mainContent.classList.remove('hidden');
            mainContent.style.opacity = '0';
            
            setTimeout(() => {
                mainContent.style.opacity = '1';
                mainContent.style.transition = 'opacity 1s ease-in';
                typeMessage(fullMessage, typedMessageElement, typingSpeed);
            }, 50); 
        }, 1000); 
    });

    function typeMessage(message, element, speed) {
        let i = 0;
        function typing() {
            if (i < message.length) {
                element.textContent += message.charAt(i);
                if (message.charAt(i) === '\n') {
                    setTimeout(typing, speed * 5); 
                } else {
                    setTimeout(typing, speed);
                }
                i++;
            } else {
                element.style.borderRight = 'none';
            }
        }
        typing();
    }


    // --- 2. Lógica de "Recuerdos Destacados" (NUEVA INTERACTIVIDAD) ---
    const memoryStars = document.querySelectorAll('.memory-star');
    const memoryPopup = document.getElementById('memory-popup');
    const memoryImage = document.getElementById('memory-image');
    const memoryText = document.getElementById('memory-text');
    let activeMemory = null;

    memoryStars.forEach(star => {
        star.addEventListener('click', () => {
            const content = star.getAttribute('data-content');
            const imageSrc = star.getAttribute('data-image');
            
            if (activeMemory === star) {
                memoryPopup.classList.add('hidden');
                activeMemory = null;
            } else {
                memoryImage.src = imageSrc; 
                memoryText.textContent = content;
                memoryPopup.classList.remove('hidden');
                activeMemory = star;
                
                // Hace scroll al pop-up para que sea visible
                memoryPopup.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    });
});