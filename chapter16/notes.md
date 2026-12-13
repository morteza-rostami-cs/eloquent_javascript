<!--

# platform game:

# what are we building?

# game has for elements:
// player: user controls this character
// coins: player can collect these
// lava: dangerous objects, that kills the player on contact
// walls: solid objects that prevent the player from moving through

#======================

# game objective:

// move, left, right, with arrow keys
// up (jump) with space, down(auto after jump)
// collect every coin
// avoid touching lava
// after all coins are collected, level is completed
// also, there are two different type of lava:
// fixed laval
// moving lava

#======================

# how to display the game?

// we will use dome elements to display game objects
// <div class="player"></div>

// use css to style game elements

// we control game objects, using: absolute, top, left and so on...

#======================

# game world:

// two categories:
// 1. static background
// 2. moving elements

#static background:

// game world is a grid

// each grid cell can contain one of three things:

// empty space
// a solid wall
// lava

#moving objects

// player can move (continuous), eg: x = 12.444

// player, coins, moving lava => all move (continuously/smooth)

# so, we have to coordinates system:

// for static background and objects => position them at grid cells. eg: row=2, col=1
// for moving objects, we need (x, y) - decimals, so, some x,y on the screen
// and probably, some ways to convert, between: row,col and x,y

#======================

let simpleLevelPlan = `
......................
..#................#..
..#..............=.#..
..#.........o.o....#..
..#.@......#####...#..
..#####............#..
......#++++++++++++#..
......##############..
......................
`;

# meaning of chars:

. => empty cell
# => wall
+ => static lava
@ => player start position
o => coin
= => horizontally moving lave
| => vertically moving lava
v => dripping lava

#======================

# understanding the moving lava types:

// 3 types of moving lava

// 1. horizontal (=)
// moves horizontally, back and forth
// when it reaches movement boundaries, left and right, it reverses direction

//2.vertical (|)
// moves vertically, back and forth
// reaches boundaries and reverses direction

//3. dripping lava (v)
//moves downward,
// when hits the ground, it spawns at starting position and repeats.

#======================

# understanding overall game lifecycle:

// game, will have multiple levels
// each level has its own initial configuration

# two main events, at each level:
// 1. completing a level
// when player collects every coin
// then game can move to the next level

//2. touching lava
// when player touches lava => game resets to it's start position
// player must try again

// so, each level, needs an initial config (start values), and a current state
// so, when resetting, we can always go back to the initial config

#======================
#======================
#======================
#======================



-->
