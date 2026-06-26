let time_s = 0
tiles.setCurrentTilemap(tilemap`level1`)
let mySprite = sprites.create(img`
    . . . . . . f f f f . . . . . . 
    . . . . f f f 2 2 f f f . . . . 
    . . . f f f 2 2 2 2 f f f . . . 
    . . f f f e e e e e e f f f . . 
    . . f f e 2 2 2 2 2 2 e e f . . 
    . . f e 2 f f f f f f 2 e f . . 
    . . f f f f e e e e f f f f . . 
    . f f e f b f 4 4 f b f e f f . 
    . f e e 4 1 f d d f 1 4 e e f . 
    . . f e e d d d d d d e e f . . 
    . . . f e e 4 4 4 4 e e f . . . 
    . . e 4 f 2 2 2 2 2 2 f 4 e . . 
    . . 4 d f 2 2 2 2 2 2 f d 4 . . 
    . . 4 4 f 4 4 5 5 4 4 f 4 4 . . 
    . . . . . f f f f f f . . . . . 
    . . . . . f f . . f f . . . . . 
    `, SpriteKind.Player)
scene.cameraFollowSprite(mySprite)
let textSprite = textsprite.create("1:00", 7, 1)
let time_m = 1
textSprite.setPosition(21, 101)
controller.moveSprite(textSprite)
controller.moveSprite(mySprite)
game.showLongText("Welcome to Cozy Town! ", DialogLayout.Bottom)
game.showLongText("At Cozy Town everything is cozy and safe.", DialogLayout.Bottom)
info.setLife(0)
game.onUpdateInterval(1000, function () {
    time_s += 1
    if (time_s >= 59) {
        time_s = 0
        time_m += 1
    }
    if (time_s < 10) {
        textSprite.setText("" + time_m + ":" + ("0" + time_s))
    } else {
        textSprite.setText("" + time_m + ":" + time_s)
    }
})
