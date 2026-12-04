
(function () {

    "use strict";

    /* =====================================
       ISOLO MYSTERIES V6
       SWIFT LIVING AR ENGINE
    ===================================== */

    const world = {

        master: null,

        layers: [],

        ready: false,

        started: performance.now(),

        duration: 24,

        playbackSpeed: 1.6

    };

    /* IMAGE LOADING */

    function loadImage(path) {

        return new Promise(resolve => {

            const img = new Image();

            img.onload = () => resolve(img);

            img.onerror = () => resolve(null);

            img.src = path;

        });
    }

    async function findImage(name) {

        const paths = [

            "./" + name,

            "./assets/" + name

        ];

        for (const path of paths) {

            const image =
                await loadImage(path);

            if (image) return image;
        }

        return null;
    }

    /* SMOOTH MOTION */

    function smooth(n) {

        n = Math.max(
            0,
            Math.min(1, n)
        );

        return n * n * (3 - 2 * n);
    }

    function pulse(t, a, b, c, d) {

        return smooth(
            (t - a) / (b - a)
        ) * (

            1 - smooth(
                (t - c) / (d - c)
            )

        );
    }

    /* INITIALISE WORLD */

    async function initialise() {

        world.master =
            await findImage("master.png");

        if (!world.master) {

            world.master =
                await findImage("puzzle.png");
        }

        if (!world.master) {

            console.error(
                "Living Mzansi: artwork missing"
            );

            return;
        }

        const images = await Promise.all([

            findImage("lion.png"),

            findImage("elephant.png"),

            findImage("boy.png")

        ]);

        world.layers = [

            {
                image: images[0],
                x: 959,
                y: 481,
                timing: [6, 8, 10, 13]
            },

            {
                image: images[1],
                x: 822,
                y: 271,
                timing: [1, 3, 5, 8]
            },

            {
                image: images[2],
                x: 0,
                y: 492,
                timing: [3, 5, 10, 14]
            }

        ];

        world.ready = true;

        world.started = performance.now();

        console.log(

            "Living Mzansi V6 ready:",

            world.layers.filter(
                layer => layer.image
            ).length,

            "animation layers"

        );
    }

    /* CHARACTER MOVEMENTS */

    function drawCharacters(ctx, t) {

        for (const layer of world.layers) {

            if (!layer.image) continue;

            const opacity = pulse(

                t,

                ...layer.timing

            );

            if (opacity <= 0.001) continue;

            ctx.globalAlpha = opacity;

            ctx.drawImage(

                layer.image,

                layer.x,

                layer.y

            );
        }

        ctx.globalAlpha = 1;
    }

    /* OCEAN MOVEMENT */

    function drawOcean(ctx, t) {

        const image = world.master;

        const sx =
            image.naturalWidth / 1491;

        const sy =
            image.naturalHeight / 1055;

        ctx.save();

        ctx.beginPath();

        ctx.moveTo(1190, 347);

        ctx.lineTo(1491, 331);

        ctx.lineTo(1491, 410);

        ctx.lineTo(1320, 390);

        ctx.closePath();

        ctx.clip();

        for (
            let y = 330;
            y < 420;
            y += 3
        ) {

            const offset =
                2 * Math.sin(

                    y * 0.14 +

                    t * Math.PI * 2 / 3

                );

            ctx.drawImage(

                image,

                1170 * sx,

                y * sy,

                321 * sx,

                3 * sy,

                1170 + offset,

                y,

                321,

                3

            );
        }

        ctx.restore();
    }

    /* CITY LIGHTS */

    function drawCity(ctx, t) {

        ctx.save();

        ctx.globalAlpha =
            0.28 * (

                1 - Math.cos(

                    t * Math.PI * 2 / 24

                )

            );

        ctx.fillStyle = "#ffe29a";

        for (
            let y = 151;
            y < 242;
            y += 7
        ) {

            for (
                let x = 819;
                x < 852;
                x += 7
            ) {

                if ((x + y) % 3 !== 0) {

                    ctx.fillRect(
                        x,
                        y,
                        3,
                        2
                    );
                }
            }
        }

        ctx.restore();
    }

    /* MAIN RENDERING ENGINE */

    function draw(ctx, width, height) {

        if (!world.ready) return false;

        const t = (

            (
                (performance.now() -
                    world.started) / 1000
            ) *

            world.playbackSpeed

        ) % world.duration;

        ctx.save();

        ctx.clearRect(

            0,

            0,

            width,

            height

        );

        ctx.imageSmoothingEnabled = true;

        ctx.imageSmoothingQuality = "high";

        ctx.scale(

            width / 1491,

            height / 1055

        );

        ctx.drawImage(

            world.master,

            0,

            0,

            1491,

            1055

        );

        drawCharacters(ctx, t);

        drawOcean(ctx, t);

        drawCity(ctx, t);

        ctx.restore();

        return true;
    }

    /* CHANGE PLAYBACK SPEED */

    function setSpeed(speed) {

        const nextSpeed = Number(speed);

        if (
            !Number.isFinite(nextSpeed) ||
            nextSpeed < 0.5 ||
            nextSpeed > 3
        ) return;

        const now = performance.now();

        const currentPhase = (

            (now - world.started) / 1000 *

            world.playbackSpeed

        ) % world.duration;

        world.playbackSpeed = nextSpeed;

        world.started = now -
            currentPhase / nextSpeed * 1000;
    }

    /* PUBLIC ENGINE CONTROLS */

    window.LivingMzansi = {

        draw: draw,

        isReady: function() {

            return world.ready;
        },

        restart: function() {

            world.started =
                performance.now();
        },

        setSpeed: setSpeed,

        getSpeed: function() {

            return world.playbackSpeed;
        }

    };

    initialise().catch(console.error);

})();
