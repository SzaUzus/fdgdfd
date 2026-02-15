const intro = document.getElementById("intro-screen");
    const content = document.getElementById("main-content");
    const bottomImg = document.getElementById("bottom-img");
    const music = document.getElementById("bg-music");

    intro.addEventListener("click", () => {
      intro.classList.add("fade-out");
      setTimeout(() => {
        intro.style.display = "none";
        music.play().catch(err => console.log("Autoplay blocked:", err));
        content.classList.add("show");
        bottomImg.classList.add("show");
      }, 1000);
    });

    const originalTitle = "Brunys";
    const glitchMap = {
      'a': '4',
      'b': '8',
      'e': '3',
      'i': '1',
      'l': '1',
      'o': '0',
      's': '5',
      't': '7',
      'u': 'v',
      'n': 'n',
      'r': 'r'
    };
    const scrambleTitle = "YNRBSU";
    function glitchTitle(title) {
      let newTitle = "";
      for (let char of title) {
        if (Math.random() < 0.3 && glitchMap[char.toLowerCase()]) {
          newTitle += glitchMap[char.toLowerCase()];
        } else {
          newTitle += char;
        }
      }
      return newTitle;
    }
    setInterval(() => {
      if (Math.random() < 0.01) {
        document.title = scrambleTitle;
      } else {
        document.title = glitchTitle(originalTitle);
      }
    }, 200);

    const images = [
      "https://cdn.jsdelivr.net/gh/SzaUzus/sgjfgjf@main/def.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/srgrga@main/freaky.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdfsdfs@main/bd.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdfsdfs@main/ep4.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdfsdfs@main/2worldscolide.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/afilitelol.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/cool.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/geek.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/loverboy.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/max.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/pronounce.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/49999.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/afiliteteaser.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/arizona.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/awshucks.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/eoe.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/epik.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/floaty.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/happier.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/kirby.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/sandwich.png",
      "https://cdn.jsdelivr.net/gh/SzaUzus/sdvxdvv@main/whataview.png",
    ];

    const img = document.getElementById("bottom-img");
    img.src = images[Math.floor(Math.random() * images.length)];

    
