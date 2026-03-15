document.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.getElementById('envelope-wrapper');
    const envelope = document.querySelector('.envelope');
    const bear = document.getElementById('bear-container');
    const clickText = document.getElementById('click-text');
    const loveGroup = document.querySelector('.love-group');
    const heartsContainer = document.getElementById('hearts-container');

    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const mainContainer = document.getElementById('main-container');
    const hummingbird = document.getElementById('hummingbird');
    const specialLetter = document.getElementById('special-letter');
    const bouquet = document.getElementById('bouquet');
    const finalHeart = document.getElementById('final-heart');

    let isOpen = false;
    let isAnimating = false;
    let finaleTriggered = false;

    // Iniciar beija-flor no modo passivo de loop
    hummingbird.classList.add('fly-loop');

    envelope.addEventListener('click', (e) => {
        if (isAnimating || isOpen || finaleTriggered) return;
        isAnimating = true;

        if (!isOpen) {
            isOpen = true;

            wrapper.classList.add('open');
            bear.classList.add('happy');
            loveGroup.classList.add('open');

            clickText.style.opacity = '0';
            createHeartsBurst();

            setTimeout(() => {
                wrapper.classList.add('presented');

                // Mostrar a pergunta
                setTimeout(() => {
                    wrapper.classList.add('show-question');
                    document.getElementById('question-box').style.display = 'block';
                    isAnimating = false;
                }, 500);

            }, 600);
        }
    });

    // Animação de botão NÃO que foge do mouse
    btnNo.addEventListener('mouseover', () => {
        const x = Math.random() * 100 - 50;
        const y = Math.random() * 100 - 50;
        btnNo.style.transform = `translate(${x}px, ${y}px)`;
    });
    btnNo.addEventListener('click', () => {
        btnNo.innerText = 'Tem certeza? 👀';
    });


    // Clique no SIM - SEQUÊNCIA DE GRAND FINALE
    btnYes.addEventListener('click', () => {
        if (finaleTriggered) return;
        finaleTriggered = true;

        mainContainer.classList.add('fade-out-main');
        hummingbird.classList.remove('fly-loop');

        setTimeout(() => {
            bouquet.classList.add('show');
            setTimeout(executeHummingbirdSpecialMission, 1000);
        }, 1000);
    });

    function executeHummingbirdSpecialMission() {
        // Passo 1: Beija flor voa pra baixo da tela buscar a carta
        hummingbird.style.transform = 'translate(50vw, 120vh) scaleX(-1)';

        setTimeout(() => {
            // Passo 2: A carta sobe BEM para o meio
            specialLetter.classList.add('pulled-up');

            // O beija flor sobrevoa ela e começa a rodear devagar (MUDANÇA AQUI = MAIS DEMORA E VOLTAS)
            hummingbird.style.transform = 'translate(65vw, 25vh) scaleX(-1)';

            setTimeout(() => {
                // VOLTA 1 - Ataca balão esquerdo
                hummingbird.style.transform = 'translate(45vw, 25vh) scaleX(1)';

                setTimeout(() => {
                    document.querySelector('.b1').classList.add('popped'); // ESTOURA

                    // Afasta e dá a volta pelo outro lado
                    hummingbird.style.transform = 'translate(30vw, 15vh) scaleX(1)';

                    setTimeout(() => {
                        // VOLTA 2 - Ataca balão direito
                        hummingbird.style.transform = 'translate(55vw, 25vh) scaleX(-1)';

                        setTimeout(() => {
                            document.querySelector('.b3').classList.add('popped'); // ESTOURA

                            // Afasta mais longe dando outra voltinha
                            hummingbird.style.transform = 'translate(70vw, 20vh) scaleX(-1)';

                            setTimeout(() => {
                                // VOLTA 3 (FINAL) - Ataca balão do meio (O ultimo)
                                hummingbird.style.transform = 'translate(50vw, 27vh) scaleX(1)';

                                setTimeout(() => {
                                    document.querySelector('.b2').classList.add('popped'); // ESTOURA!

                                    // Bate em retirada pro alto!
                                    hummingbird.style.transform = 'translate(120vw, -20vh) scaleX(1)';

                                    // Passo 4: Sem balões, a carta cai e surge o Coração Gigante
                                    setTimeout(() => {
                                        specialLetter.classList.remove('pulled-up');
                                        specialLetter.classList.add('falling');

                                        setTimeout(() => {
                                            bouquet.style.opacity = '0';
                                            createHeartsBurst();
                                            createHeartsBurst();
                                            finalHeart.classList.add('show');
                                        }, 1500);

                                    }, 800);

                                }, 1000); // Tempo do mergulho
                            }, 1200); // Tempo da revoada 2
                        }, 1000); // tempo mergulho 2
                    }, 1200); // Tempo da revoada 1
                }, 1000); //  tempo do mergulho 1
            }, 3000); // Tempo da carta subir pro meio

        }, 1500);
    }

    function createHeart() {
        if (!heartsContainer) return;
        const wrapperElement = document.createElement('div');
        wrapperElement.classList.add('heart-wrapper');
        wrapperElement.style.setProperty('--left', Math.random() * 100 + 'vw');
        wrapperElement.style.setProperty('--duration', (Math.random() * 3 + 4) + 's');
        const size = (Math.random() * 10 + 10) + 'px';
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.setProperty('--size', size);
        wrapperElement.appendChild(heart);
        heartsContainer.appendChild(wrapperElement);
        setTimeout(() => { wrapperElement.remove(); }, 7000);
    }

    setInterval(createHeart, 400);

    function createHeartsBurst() {
        for (let i = 0; i < 30; i++) {
            setTimeout(createHeart, i * 40);
        }
    }
});
