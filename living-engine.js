
(function () {

    "use strict";

    /* =====================================
       ISOLO MYSTERIES V7
       LIVING LANDSCAPES ENGINE
    ===================================== */

    const W = 1491;

    const H = 1055;

    const D = 24;

    let master = null;

    let original = null;

    let car = null;

    let patch = null;

    let layers = [];

    let ready = false;

    let speed = 1.6;

    let start = performance.now();

    /* =====================================
       LOAD IMAGE ASSETS
    ===================================== */

    function load(path) {

        return new Promise(resolve => {

            const image = new Image();

            image.onload = () => resolve(image);

            image.onerror = () => resolve(null);

            image.src = path;
        });
    }

    async function find(filename) {

        const paths = [

            "./" + filename,

            "./assets/" + filename

        ];

        for (const path of paths) {

            const image = await load(path);

            if (image) {

                console.log("Loaded:", path);

                return image;
            }
        }

        console.warn("Missing:", filename);

        return null;
    }

    /* =====================================
       SMOOTH MOVEMENT
    ===================================== */

    function smooth(value) {

        value = Math.max(

            0,

            Math.min(1, value)

        );

        return value * value * (3 - 2 * value);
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

    /* =====================================
       INITIALISE THE LIVING WORLD
    ===================================== */

    async function initialise() {

        const assets = await Promise.all([

            find("master.png"),

            find("puzzle.png"),

            find("cablecar.png"),

            find("cablecar-background.png")

        ]);

        master = assets[0];

        original = assets[1];

        car = assets[2];

        patch = assets[3];

        master = master || original;

        if (!master) {

            console.error(
                "Living Mzansi: artwork missing"
            );

            return;
        }

        const images = await Promise.all([

            find("lion.png"),

            find("elephant.png"),

            find("boy.png")

        ]);

        layers = [

            {
                name: "Lion",

                image: images[0],

                x: 959,

                y: 481,

                timing: [6, 8, 10, 13]
            },

            {
                name: "Elephant",

                image: images[1],

                x: 822,

                y: 271,

                timing: [1, 3, 5, 8]
            },

            {
                name: "Boy",

                image: images[2],

                x: 0,

                y: 492,

                timing: [3, 5, 10, 14]
            }

        ];

        ready = true;

        start = performance.now();

        console.log(
            "Living Mzansi V7 ready"
        );

        console.log(
            "Cable car:",
            car && patch
                ? "Active"
                : "Assets missing"
        );
    }

    /* =====================================
       LION, ELEPHANT AND BOY
    ===================================== */

    function drawCharacters(ctx, t) {

        for (const layer of layers) {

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

    /* =====================================
       DURBAN OCEAN MOVEMENT
    ===================================== */

    function drawOcean(ctx, t) {

        ctx.save();

        ctx.beginPath();

        ctx.moveTo(1190, 347);

        ctx.lineTo(1491, 331);

        ctx.lineTo(1491, 410);

        ctx.lineTo(1320, 390);

        ctx.closePath();

        ctx.clip();

        const sx = master.naturalWidth / W;

        const sy = master.naturalHeight / H;

        for (

            let y = 330;

            y < 420;

            y += 3

        ) {

            const offset = 2 * Math.sin(

                y * 0.14 +

                t * Math.PI * 2 / 3

            );

            ctx.drawImage(

                master,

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

    /* =====================================
       JOHANNESBURG CITY LIGHTS
    ===================================== */

    function drawCity(ctx, t) {

        ctx.save();

        ctx.globalAlpha = 0.28 * (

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

    /* =====================================
       TABLE MOUNTAIN CABLE CAR
    ===================================== */

    function drawCableCar(ctx, t) {

        if (!car || !patch) return;

        ctx.save();

        ctx.globalAlpha = 1;

        /*
        Remove the stationary cable car
        using the reconstructed background.
        */

        ctx.drawImage(

            patch,

            128,

            38

        );

        /*
        Smooth forward and backward travel.
        */

        const travel = (

            1 - Math.cos(

                t * Math.PI * 2 / 12

            )

        ) / 2;

        /*
        Horizontal travel distance.
        */

        const dx = 90 * travel - 35;

        /*
        Follow the diagonal cable.
        */

        const carX = 177 + dx;

        const carY = 60 + dx * 0.59;

        /*
        Subtle cabin sway.
        */

        const sway = 0.018 * Math.sin(

            t * Math.PI * 2 / 3

        );

        ctx.translate(

            carX,

            carY

        );

        ctx.rotate(sway);

        ctx.drawImage(

            car,

            -42,

            -15

        );

        ctx.restore();
    }

    /* =====================================
       MAIN RENDERING ENGINE
    ===================================== */

    function draw(ctx, width, height, phase) {

        if (!ready) return false;

        const t = Number.isFinite(phase)

            ? phase

            : (

                (performance.now() - start)

                / 1000 * speed

            ) % D;

        ctx.save();

        ctx.setTransform(

            width / W,

            0,

            0,

            height / H,

            0,

            0

        );

        ctx.globalAlpha = 1;

        ctx.imageSmoothingEnabled = true;

        ctx.imageSmoothingQuality = "high";

        /*
        Preserve original artwork.
        */

        ctx.drawImage(

            master,

            0,

            0,

            W,

            H

        );

        /*
        Render all living elements.
        */

        drawCharacters(ctx, t);

        drawOcean(ctx, t);

        drawCity(ctx, t);

        drawCableCar(ctx, t);

        ctx.restore();

        return true;
    }

    /* =====================================
       CHANGE ANIMATION SPEED
    ===================================== */

    function setSpeed(value) {

        const nextSpeed = Number(value);

        if (

            !Number.isFinite(nextSpeed) ||

            nextSpeed < 0.5 ||

            nextSpeed > 3

        ) return;

        const now = performance.now();

        const currentPhase = (

            (now - start) / 1000 * speed

        ) % D;

        speed = nextSpeed;

        start = now -

            currentPhase / speed * 1000;
    }

    /* =====================================
       PUBLIC ENGINE CONTROLS
    ===================================== */

    window.LivingMzansi = {

        draw: draw,

        isReady: function() {

            return ready;
        },

        restart: function() {

            start = performance.now();
        },

        getSpeed: function() {

            return speed;
        },

        setSpeed: setSpeed,

        getOriginal: function() {

            return original || master;
        },

        hasCableCar: function() {

            return Boolean(car && patch);
        }

    };

    initialise().catch(error => {

        console.error(

            "Living Mzansi engine error:",

            error

        );
    });

})();
