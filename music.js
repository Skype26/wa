/**
 * activar la musica y mantener activa la musica aunque cambie de pestaña
 * se usara el guardado en localStorage para mantener activa la musica aunque cambie de pestaña
 **/
const btn_musica = document.querySelector('.btn-musica');
const audio = new Audio('twenty one pilots Tear In My Heart OFFICIAL VIDEO.mp3');


window.onload = () => {
    const savedTime = sessionStorage.getItem('musicTime');
    const isPlaying = sessionStorage.getItem('musicPlaying');



    if (savedTime) {
        audio.currentTime = savedTime;
    }
    if (isPlaying === 'true') {
        audio.play().catch(e => console.log("espera a que el usuario interactue"));
        if (btn_musica) btn_musica.textContent = "Reproduciendo.."
    }
    audio.ontimeupdate = () => {
        sessionStorage.setItem('musicTime', audio.currentTime);
    }

    if (btn_musica) {
        btn_musica.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                btn_musica.textContent = "Reproduciendo..";
                sessionStorage.setItem('musicPlaying', 'true');
            } else {
                audio.pause();
                btn_musica.textContent = "Musica pausada";
                sessionStorage.setItem('musicPlaying', 'false');
            }
        });
    }

};
