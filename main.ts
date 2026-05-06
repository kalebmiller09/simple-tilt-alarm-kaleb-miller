input.onGesture(Gesture.Shake, function () {
    basic.showIcon(IconNames.Angry)
    music.play(music.stringPlayable("G A B B B A G G ", 120), music.PlaybackMode.UntilDone)
    if (input.buttonIsPressed(Button.A)) {
        music.stopAllSounds()
    }
})
