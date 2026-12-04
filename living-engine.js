
(() => {

    "use strict";

    /* =====================================
       ISOLO MYSTERIES V8.1
       THE COMPLETE LIVING WORLD
    ===================================== */

    const W = 1491;

    const H = 1055;

    const D = 24;

    let suv = null;

    let suvPatch = null;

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

    const load = path => new Promise(resolve => {

        const image = new Image();

        image.onload = () => resolve(image);

        image.onerror = () => resolve(null);

        image.src = path;

    });

    async function find(name) {

        return (

            await load("./" + name) ||

            await load("./assets/" + name)

        );
    }

    /* =====================================
       SMOOTH ANIMATION FUNCTIONS
    ===================================== */

    const smooth = value => {

        value = Math.max(

            0,

            Math.min(1, value)

        );

        return value * value * (3 - 2 * value);
    };

    const pulse = (t, a, b, c, d) =>

        smooth((t - a) / (b - a)) *

        (1 - smooth((t - c) / (d - c)));

    /* =====================================
       INITIALISE THE LIVING WORLD
    ===================================== */

    async function init() {

        [

            master,

            original,

            car,

            patch

        ] = await Promise.all([

            "master.png",

            "puzzle.png",

            "cablecar.png",

            "cablecar-background.png"

        ].map(find));

        master = master || original;

        if (!master) {

            console.error(
                "Living Mzansi: artwork missing."
            );

            return;
        }

        /* Load the red SUV assets */

        [

            suv,

            suvPatch

        ] = await Promise.all([

            find("red-suv.png"),

            find("red-suv-background.png")

        ]);

        /* Load existing character assets */

        const images = await Promise.all([

            "lion.png",

            "elephant.png",

            "boy.png"

        ].map(find));

        layers = [

            {
                i: images[0],

                x: 959,

                y: 481,

                t: [6, 8, 10, 13]
            },

            {
                i: images[1],

                x: 822,

                y: 271,

                t: [1, 3, 5, 8]
            },

            {
                i: images[2],

                x: 0,

                y: 492,

                t: [3, 5, 10, 14]
            }

        ];

        ready = true;

        start = performance.now();

        console.log(
            "Living Mzansi V8.1 ready."
        );

        console.log(
            "Cable car active:",
            Boolean(car && patch)
        );

        console.log(
            "Red SUV active:",
            Boolean(suv && suvPatch)
        );
    }

    /* =====================================
       LOCAL ENVIRONMENTAL MOVEMENT

       Moves individual areas without
       distorting the entire artwork.
    ===================================== */

    function region(

        ctx,

        t,

        x,

        y,

        w,

        h,

        dx,

        dy,

        period

    ) {

        const sx =
            master.naturalWidth / W;

        const sy =
            master.naturalHeight / H;

        ctx.save();

        ctx.beginPath();

        ctx.ellipse(

            x + w / 2,

            y + h / 2,

            w / 2,

            h / 2,

            0,

            0,

            Math.PI * 2

        );

        ctx.clip();

        const angle =
            t * Math.PI * 2 / period;

        ctx.globalAlpha = 0.30;

        ctx.drawImage(

            master,

            x * sx,

            y * sy,

            w * sx,

            h * sy,

            x + dx * Math.sin(angle),

            y + dy * Math.sin(angle + 0.7),

            w,

            h

        );

        ctx.restore();
    }

    /* =====================================
       ENVIRONMENTAL ANIMATION
    ===================================== */

    function environment(ctx, t) {

        /* Table Mountain clouds */

        region(

            ctx, t,

            240, 0,

            290, 62,

            3, 0,

            24

        );

        /* Durban clouds */

        region(

            ctx, t,

            1050, 0,

            350, 125,

            4, 1,

            24

        );

        /* Johannesburg palm trees */

        region(

            ctx, t,

            970, 250,

            105, 105,

            2, 1,

            6

        );

        /* Durban palm trees */

        region(

            ctx, t,

            1130, 320,

            110, 95,

            2, 1,

            8

        );

        /* Upper-left leaves */

        region(

            ctx, t,

            0, 10,

            65, 100,

            2, 1,

            6

        );

        /* Foreground flowers */

        region(

            ctx, t,

            15, 930,

            210, 120,

            2, 2,

            6

        );

        /* Foreground vegetation */

        region(

            ctx, t,

            700, 850,

            220, 190,

            2, 1,

            8

        );

        /* =====================================
           FAMILY MOVEMENT
        ===================================== */

        /* Grandfather */

        region(

            ctx, t,

            52, 390,

            115, 105,

            1, 1.4,

            4

        );

        /* Grandmother */

        region(

            ctx, t,

            155, 427,

            115, 110,

            1.4, 1,

            6

        );

        /* Father */

        region(

            ctx, t,

            390, 400,

            92, 105,

            1, 1.5,

            4

        );

        /* Mother */

        region(

            ctx, t,

            474, 420,

            115, 105,

            1.5, 1,

            6

        );

        /* =====================================
           RISING BRAAI SMOKE
        ===================================== */

        ctx.save();

        for (let i = 0; i < 8; i++) {

            const progress = (

                t / 6 + i / 8

            ) % 1;

            const x =

                457 +

                Math.sin(progress * 5 + i) * 12 +

                progress * 25;

            const y =

                630 - progress * 112;

            const radius =

                8 + progress * 21;

            const alpha =

                0.10 *

                Math.sin(Math.PI * progress);

            const gradient =
                ctx.createRadialGradient(

                    x,

                    y,

                    0,

                    x,

                    y,

                    radius

                );

            gradient.addColorStop(

                0,

                `rgba(231,229,218,${alpha})`

            );

            gradient.addColorStop(

                1,

                "rgba(231,229,218,0)"

            );

            ctx.fillStyle = gradient;

            ctx.fillRect(

                x - radius,

                y - radius,

                radius * 2,

                radius * 2

            );
        }

        /* =====================================
           OCEAN REFLECTIONS
        ===================================== */

        for (let i = 0; i < 16; i++) {

            const x =

                1260 + (i * 37) % 210;

            const y =

                354 + (i * 13) % 24;

            ctx.globalAlpha =

                0.13 * (

                    1 + Math.sin(

                        t * Math.PI / 2 + i

                    )

                ) / 2;

            ctx.fillStyle = "#fff8df";

            ctx.fillRect(

                x,

                y,

                5 + i % 5,

                1

            );
        }

        ctx.restore();
    }

    /* =====================================
       MAIN ANIMATION RENDERER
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

        /* Preserve the original artwork */

        ctx.drawImage(

            master,

            0,

            0,

            W,

            H

        );

        /* =====================================
           LION, ELEPHANT AND BOY
        ===================================== */

        for (const layer of layers) {

            if (!layer.i) continue;

            ctx.globalAlpha = pulse(

                t,

                ...layer.t

            );

            if (ctx.globalAlpha > 0.001) {

                ctx.drawImage(

                    layer.i,

                    layer.x,

                    layer.y

                );
            }
        }

        ctx.globalAlpha = 1;

        /* =====================================
           DURBAN OCEAN WAVES
        ===================================== */

        ctx.save();

        ctx.beginPath();

        ctx.moveTo(1190, 347);

        ctx.lineTo(1491, 331);

        ctx.lineTo(1491, 410);

        ctx.lineTo(1320, 390);

        ctx.closePath();

        ctx.clip();

        const sx =
            master.naturalWidth / W;

        const sy =
            master.naturalHeight / H;

        for (

            let y = 330;

            y < 420;

            y += 3

        ) {

            const displacement =

                2 * Math.sin(

                    y * 0.14 +

                    t * 2 * Math.PI / 3

                );

            ctx.drawImage(

                master,

                1170 * sx,

                y * sy,

                321 * sx,

                3 * sy,

                1170 + displacement,

                y,

                321,

                3

            );
        }

        ctx.restore();

        /* =====================================
           JOHANNESBURG SKYLINE LIGHTS
        ===================================== */

        ctx.globalAlpha =

            0.28 * (

                1 - Math.cos(

                    t * 2 * Math.PI / 24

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

        ctx.globalAlpha = 1;

        /* Render environmental movements */

        environment(ctx, t);

        /* =====================================
           TABLE MOUNTAIN CABLE CAR
        ===================================== */

        if (car && patch) {

            /* Remove stationary cable car */

            ctx.drawImage(

                patch,

                128,

                38

            );

            /* Smooth diagonal travel */

            const travel = (

                1 - Math.cos(

                    t * 2 * Math.PI / 12

                )

            ) / 2;

            const dx =

                90 * travel - 35;

            ctx.save();

            ctx.translate(

                177 + dx,

                60 + dx * 0.59

            );

            /* Gentle cable car sway */

            ctx.rotate(

                0.018 * Math.sin(

                    t * 2 * Math.PI / 3

                )

            );

            ctx.drawImage(

                car,

                -42,

                -15

            );

            ctx.restore();
        }

        /* =====================================
           RED SUV ROAD ANIMATION
        ===================================== */

        if (suv && suvPatch) {

            /*
            Remove the original stationary
            vehicle using the background patch.
            */

            ctx.drawImage(

                suvPatch,

                686,

                402

            );

            /*
            Smooth forward and return movement.
            */

            const journey = (

                1 - Math.cos(

                    t * 2 * Math.PI / 12

                )

            ) / 2;

            ctx.save();

            /*
            Follow the road with a small
            horizontal and vertical movement.
            */

            ctx.translate(

                690 - 18 * journey,

                406 - 5 * journey

            );

            /*
            Perspective scaling gives the
            impression of changing distance.
            */

            ctx.scale(

                1 - 0.08 * journey,

                1 - 0.08 * journey

            );

            /*
            Gentle turning motion.
            */

            ctx.rotate(

                -0.025 * journey

            );

            ctx.drawImage(

                suv,

                0,

                0

            );

            ctx.restore();
        }

        ctx.restore();

        return true;
    }

    /* =====================================
       PUBLIC ENGINE CONTROLS

       Compatible with the existing AR
       index.html and cinematic experience.
    ===================================== */

    window.LivingMzansi = {

        draw: draw,

        isReady: () => ready,

        restart: () => {

            start = performance.now();

        },

        getSpeed: () => speed,

        setSpeed: value => {

            const nextSpeed = Number(value);

            if (

                Number.isFinite(nextSpeed) &&

                nextSpeed > 0

            ) {

                const now = performance.now();

                start = now -

                    (now - start) *

                    speed / nextSpeed;

                speed = nextSpeed;
            }
        },

        getOriginal: () =>

            original || master,

        hasCableCar: () =>

            Boolean(car && patch),

        hasSUV: () =>

            Boolean(suv && suvPatch)

    };

    /* =====================================
       START LIVING MZANSI
    ===================================== */

    init().catch(error => {

        console.error(

            "Living Mzansi engine error:",

            error

        );
    });

})();
