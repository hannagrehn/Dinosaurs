# 🦖 Dinosaurs

```
                          ############
                          ######o#####
                          ############
                    ####################
                    ####################
                    ####################
                    ###########^ ^ ^ ^ ^
      #########################
  ###########################
#############################
#############################
########      ###############
####          ###############
              ###############
              ###############
             ##################
             ######      ######
             ######      ######
           ##########  ##########
```

A little arcade of prehistoric games and Java experiments, all dinosaur themed. Everything in this repo runs standalone — no build step, no dependencies, no server required (unless noted).

## Play the games

Open [`index.html`](index.html) in your browser for a hub linking to everything below, or jump straight into a game:

| Game | Description |
| --- | --- |
| [DinoHat](DinoHat/index.html) | Multiplayer hat game: fill the hat with catchphrases, then race the clock to guess who said what. Requires the [DinoHat server](#dinohat-server) to be running. |
| [DinoMemory](DinoMemory/index.html) | Classic memory match with 16 dino-themed cards. Fewer moves and less time means a better score. |
| [DinoSnake](DinoSnake/index.html) | Snake, but the head is a dinosaur. Chomp eggs, grow longer, don't hit the walls or your own tail. |
| [DinoMan](DinoMan/index.html) | Pac-Man, but every creature is a dinosaur. Chomp eggs, dodge raptors, and turn the tables with power eggs. |
| [DinoWordle](DinoWordle/index.html) | Wordle with a prehistoric twist — guess the 5-letter dino-world word in 6 tries. |
| [DinoWine](DinoWine/index.html) | Chrome-dino-style runner where you balance a wine glass and jump cacti. A desktop [Java program](#dinowine-desktop-game) — runs standalone, outside the browser. |
| [DinoFly](DinoFly/index.html) | Flappy Bird, but it's a pterodactyl. Flap between the fossil pillars without clipping a wing. |
| [DinoZuck](DinoZuck/index.html) | Silly trivia: is Mark Zuckerberg secretly a dinosaur? 5 random questions per round, drawn from a pool of 30 mixing real facts with wild reptile theories. |
| [DinoWhack](DinoWhack/index.html) | Whack-a-mole with raptors. Whack the rexes for points, but leave the friendly baby dinos alone or you'll lose points. |
| [DinoDojo](DinoDojo/index.html) | Best-of-3 karate duels up a dojo ladder of dino opponents. Punch, kick, block, and dodge your way to the top. |

### DinoHat server

`DinoHat/DinoHat.java` is the backend for the DinoHat game (rooms, players, clues, timers). Compile and run it, then open `DinoHat/index.html` through that server:

```powershell
cd DinoHat
javac DinoHat.java
java DinoHat
```

DinoMemory, DinoSnake, DinoMan, DinoWordle, DinoFly, DinoZuck, DinoWhack, and DinoDojo are fully static and can be opened directly as files — no server needed.

### DinoWine (desktop game)

`DinoWine.java` is a standalone Java Swing desktop game, not a browser page. Compile and run it from the repo root:

```powershell
javac DinoWine.java
java DinoWine
```

A game window opens directly — no browser or server involved. See [`DinoWine/index.html`](DinoWine/index.html) for controls.

## Other dino stuff

- `TRex.java` — an ASCII T-Rex that runs back and forth in your terminal.
- `trex-ascii.txt` — a standalone ASCII T-Rex.
- `velociraptor-ascii.txt` — a standalone ASCII Velociraptor, sickle claw and all.
- `pterodactyl-ascii.txt` — a standalone ASCII Pterodactyl, wings spread wide.
- `dinosaurs.txt` — quick facts about famous dinosaur species.
- `highscore.txt` — a saved high score.

## Tech

Plain HTML, CSS, and vanilla JavaScript for the browser games; plain Java for `DinoHat`, `TRex`, and `DinoWine`. No frameworks, no package managers.
