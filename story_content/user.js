function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6bSLiDoO4IF":
        Script1();
        break;
      case "6cmAiDXBCbV":
        Script2();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgmusic');
if (audio === null) {
    audio = document.createElement('audio');
    audio.id = 'bgmusic';
    audio.loop = true;
    audio.src = 'musiklatar.mp3';
    document.body.appendChild(audio);
}
audio.play().catch(e => console.log("Autoplay ditolak browser, tapi klik pengguna seharusnya mengizinkannya."));
}

function Script2()
{
  var audio = document.getElementById('bgmusic');
if (audio) {
  audio.pause();
  audio.currentTime = 0;
}
}

