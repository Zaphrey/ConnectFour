window.Test = function(id)
{
    let gamePiece = document.getElementById(id);

    let prevChange = 0
    let prevY = gamePiece.getBoundingClientRect().y;

    let audioScale = 5
    let audioVolume = 5;

    let interval = setInterval(() => {
        let rect = gamePiece.getBoundingClientRect();
        let change = (prevY - rect.y);

        if (prevChange < 0 && change >= 0) {
            let audio = document.createElement("audio");
            audio.setAttribute("src", "../sfx/Piece.mp3");
            audio.volume = audioVolume / audioScale;
            audio.preservesPitch = false;
            audio.playbackRate = 0.9 + Math.random() / 5;
            audio.play();

            audioVolume -= 1;

            // console.log(audioVolume / audioScale)

            // Remote the audio after one second
            setTimeout(() => {
                audio.remove();
            }, 1000)
        }

        prevChange = change;
        prevY = rect.y;

        if (prevChange == 0 && change == 0) {
            clearInterval(interval);
            console.log("Stopping interval")
        }
    }, 2);
}