/* 1= vamos selecionar a class mario */
const mario = document.querySelector(".mario");
const pipe = document.querySelector(".pipe");

/* 3= ira adicionar class jump
na class mario */

const jump = () => {
  mario.classList.add("jump");

  /* 4= toda hora que a função jump executar
ao fim ira chamar o remove
ira remover a class jump, para ai sim adicionar de novo
ira ficar nesse loop */

  setTimeout(() => {
    mario.classList.remove("jump");
  }, 500);
};

/* 5= pipe parar, quando chega no mario */
const loop = setInterval(() => {
  const pipePosition = pipe.offsetLeft;
  /* vamos pegar o estilo computado na imagem do mario
  acessamos class mario e pegamos o bottom*/

  /* + e o replace, ira converter valor do bottom de string
  para numero */
  const marioPosition = +window
    .getComputedStyle(mario)
    .bottom.replace("px", "");

  /* se o pipe estiver a 120px ou menos da esquerda
  ele irá para a animação */
  if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
    pipe.style.animation = "none";
    pipe.style.left = `${pipePosition}px`;

    /* quando o mario tocar no tubo, ele para ali mesmo */
    mario.style.animation = "none";
    mario.style.bottom = `${marioPosition}px`;

    /* quando o mario tocar o tubo, a imagem dele troca
    para game over */

    mario.src = "./img/game-over.png";
    mario.style.width = "90px";
    mario.style.marginLeft = "30px";
  }
}, 10);

/* 2= quando clicarmos em qualquer tecla
ele ira pegar a class jumo, vai chamar a funçao jump acima */
document.addEventListener("keydown", jump);
