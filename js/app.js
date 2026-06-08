// app.js

const menu = document.querySelector('.container');

// Efecto 3D sutil al mover el mouse
document.addEventListener('mousemove', (e) => {
  // Calculamos la posición del ratón respecto al centro de la pantalla
  const x = (window.innerWidth / 2 - e.pageX) / 60;
  const y = (window.innerHeight / 2 - e.pageY) / 60;

  // Movemos ligeramente el bloque del menú en la dirección opuesta al ratón
  // Verificamos que 'menu' exista antes de aplicarle estilos
  if (menu) { 
      menu.style.transform = `translate(${x}px, ${y}px)`;
  }
});

document.addEventListener("DOMContentLoaded", function () {
    let menuItems = document.querySelectorAll('.text span[id^="m_"]');
    let currentIndex = 0;
    menuItems[currentIndex].style.transform = 'scale(130%) rotate(-28deg) translate(28px, 10px)';
    menuItems[currentIndex].style.zIndex = '1';
    document.getElementById('t_skill').style.opacity = '1';
    document.getElementById('t_skillw').style.opacity = '1';
    document.getElementById('t_skillch').style.opacity = '1';
    document.getElementById('t_skillch1').style.opacity = '1';

    menuItems[currentIndex].focus();

    document.addEventListener("keydown", function (event) {
        switch (event.key) {
            case "ArrowDown":
                currentIndex = (currentIndex + 1) % menuItems.length;
                break;
            case "ArrowUp":
                currentIndex = (currentIndex - 1 + menuItems.length) % menuItems.length;
                break;
            case "Enter":
                console.log("Enter pressed for:", menuItems[currentIndex].textContent);
                break;
            default:
                return;
        }

        menuItems[currentIndex].focus();

        menuItems.forEach(item => {
            item.style.transform = '';
            item.style.zIndex = '';
            item.style.opacity = '';
        });

        document.querySelectorAll('[id^="t_"]').forEach(function (tElement) {
            tElement.style.opacity = '0';
        });

        switch (menuItems[currentIndex].id) {
            case "m_skill":
                menuItems[currentIndex].style.transform = 'scale(130%) rotate(-28deg) translate(28px, 10px)';
                menuItems[currentIndex].style.zIndex = '1';
                document.getElementById('t_skill').style.opacity = '1';
                document.getElementById('t_skillw').style.opacity = '1';
                document.getElementById('t_skillch').style.opacity = '1';
                document.getElementById('t_skillch1').style.opacity = '1';
                break;
            case "m_item":
                menuItems[currentIndex].style.transform = 'scale(130%) rotate(-14deg) translate(36px, 6px)';
                menuItems[currentIndex].style.zIndex = '1';
                document.getElementById('t_item').style.opacity = '1';
                document.getElementById('t_itemw').style.opacity = '1';
                document.getElementById('t_itemch').style.opacity = '1';
                document.getElementById('t_itemch1').style.opacity = '1';
                break;
            case "m_equip":
                menuItems[currentIndex].style.transform = 'scale(130%) rotate(-20deg) translate(32px, 8px)';
                menuItems[currentIndex].style.zIndex = '1';
                document.getElementById('t_equip').style.opacity = '1';
                document.getElementById('t_equipw').style.opacity = '1';
                document.getElementById('t_equipch').style.opacity = '1';
                document.getElementById('t_equipch1').style.opacity = '1';
                break;
            case "m_persona":
                menuItems[currentIndex].style.transform = 'scale(130%) rotate(-18deg) translate(24px, 2px)';
                menuItems[currentIndex].style.zIndex = '1';
                document.getElementById('t_persona').style.opacity = '1';
                document.getElementById('t_personaw').style.opacity = '1';
                document.getElementById('t_personach').style.opacity = '1';
                document.getElementById('t_personach1').style.opacity = '1';
                break;
            case "m_stats":
                menuItems[currentIndex].style.transform = 'scale(130%) translate(40px, -4px)';
                menuItems[currentIndex].style.zIndex = '1';
                document.getElementById('t_stats').style.opacity = '1';
                document.getElementById('t_statsw').style.opacity = '1';
                document.getElementById('t_statsch').style.opacity = '1';
                document.getElementById('t_statsch1').style.opacity = '1';
                break;
            case "m_quest":
                menuItems[currentIndex].style.transform = 'scale(130%) rotate(-12deg) translate(36px, 4px)';
                menuItems[currentIndex].style.zIndex = '1';
                document.getElementById('t_quest').style.opacity = '1';
                document.getElementById('t_questw').style.opacity = '1';
                document.getElementById('t_questch').style.opacity = '1';
                document.getElementById('t_questch1').style.opacity = '1';
                break;
            case "m_socialLink":
                menuItems[currentIndex].style.transform = 'scale(130%) rotate(-6deg) translate(28px, -2px)';
                menuItems[currentIndex].style.zIndex = '1';
                document.getElementById('t_socialLink').style.opacity = '1';
                document.getElementById('t_socialLinkw').style.opacity = '1';
                document.getElementById('t_socialLinkch').style.opacity = '1';
                document.getElementById('t_socialLinkch1').style.opacity = '1';
                break;
            case "m_calendar":
                menuItems[currentIndex].style.transform = 'scale(130%) rotate(-4deg) translate(26px, 0px)';
                menuItems[currentIndex].style.zIndex = '1';
                document.getElementById('t_calendar').style.opacity = '1';
                document.getElementById('t_calendarw').style.opacity = '1';
                document.getElementById('t_calendarch').style.opacity = '1';
                document.getElementById('t_calendarch1').style.opacity = '1';
                break;
            case "m_system":
                menuItems[currentIndex].style.transform = 'scale(130%) rotate(8deg) translate(32px, 0px)';
                menuItems[currentIndex].style.zIndex = '1';
                document.getElementById('t_system').style.opacity = '1';
                document.getElementById('t_systemw').style.opacity = '1';
                document.getElementById('t_systemch').style.opacity = '1';
                document.getElementById('t_systemch1').style.opacity = '1';
            default:
                break;
        }
    });
});

const bgVideo = document.getElementById('bg-video');

// 1. Detectar cuando la página se restaura desde el caché (botón 'Atrás')
window.addEventListener('pageshow', (event) => {
  // event.persisted es true si la página viene del Bfcache
  if (event.persisted && bgVideo.paused) {
    bgVideo.play();
  }
});

// 2. Detectar cuando cambias de pestaña y vuelves
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && bgVideo.paused) {
    bgVideo.play();
  }
});