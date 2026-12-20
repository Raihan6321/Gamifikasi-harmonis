function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5yG0D3017x9":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSongku');
audio.src="BGM.mp3";
audio.load();
audio.play();
audio.volume=0.1;
}

