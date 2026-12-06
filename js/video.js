(function () {
    /* ------------------------------------------------------------------
       ADD YOUR VIDEOS HERE. One object per video.
       type:     "youtube" | "vimeo" | "file"
       id:       YouTube ID (after v=), Vimeo ID, or for "file" the mp4 path
       title:    card title
       client:   line under the title
       category: used for the filter buttons
       tools:    optional list shown as small tags
       vertical: true for Reels / Shorts (9:16)
       poster:   optional thumbnail image (needed for Vimeo)
    ------------------------------------------------------------------- */
    var VIDEOS = [
        /* ---- VIDEOS (16:9) ---- */
        { type: "file", id: "assets/video/Solarpv 01.mp4", poster: "assets/img/solarpv.jpg", title: "Solarpv", client: "Solarpv", category: "Videos", tools: ["CapCut Pro"] },
        { type: "file", id: "assets/video/KOME Final Subtitles Intro.mp4", poster: "assets/img/kome.jpg", title: "KOME lift and Elevator", client: "KOME", category: "Videos", tools: ["CapCut Pro"] },
        { type: "file", id: "assets/video/Mtech Global.mp4", poster: "assets/img/mtech-global.jpg", title: "Mtech Global Investment Company", client: "Mtech Global Investment Company", category: "Videos", tools: ["CapCut Pro"] },

        /* ---- REELS (vertical 9:16) ---- */
        { type: "file", id: "assets/video/Jireh Tech Video English.mp4", poster: "assets/img/jireh-english.jpg", title: "Jireh Tech Video (English)", client: "Jireh Tech", category: "Reels", tools: ["CapCut Pro"], vertical: true },
        { type: "file", id: "assets/video/Jireh Tech Video Malay.mp4", poster: "assets/img/jireh-malay.jpg", title: "Jireh Tech Video (Malay)", client: "Jireh Tech", category: "Reels", tools: ["CapCut Pro"], vertical: true }
    ];

    var grid = document.getElementById("veGrid"),
        filters = document.getElementById("veFilters"),
        modal = document.getElementById("veModal"),
        frame = document.getElementById("veFrame"),
        caption = document.getElementById("veCaption"),
        closeBtn = document.getElementById("veClose"),
        lastFocus = null;

    if (!grid) return;

    function esc(s) {
        return String(s).replace(/[&<>"]/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
        });
    }

    /* Card preview: your own files play muted + looped right on the card
       (only while the card is on screen, and never for "reduce motion" users). */
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function sync(vid) {
        var go = vid._vis && !reduce && !modal.classList.contains("open");
        if (go) { var p = vid.play(); if (p && p.catch) p.catch(function () { }); }
        else vid.pause();
    }
    function syncAll() { [].forEach.call(grid.querySelectorAll("video"), sync); }

    var io = "IntersectionObserver" in window
        ? new IntersectionObserver(function (entries) {
            entries.forEach(function (e) { e.target._vis = e.isIntersecting; sync(e.target); });
        }, { threshold: 0.35 })
        : null;

    function thumb(v) {
        if (v.type === "file")
            return '<video src="' + encodeURI(v.id) + (v.poster ? '' : '#t=0.1') + '"' +
                (v.poster ? ' poster="' + esc(v.poster) + '"' : '') +
                ' muted loop playsinline preload="metadata" disablepictureinpicture></video>';
        if (v.poster) return '<img src="' + esc(v.poster) + '" alt="" loading="lazy" onerror="this.remove()">';
        if (v.type === "youtube") return '<img src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">';
        return "";
    }

    function render(cat) {
        grid.innerHTML = "";
        VIDEOS.forEach(function (v) {
            if (cat !== "All" && v.category !== cat) return;
            var tags = '<li>' + esc(v.category) + '</li>';
            (v.tools || []).forEach(function (t) { tags += '<li>' + esc(t) + '</li>'; });

            var card = document.createElement("article");
            card.className = "vcard" + (v.vertical ? " vtall" : "");
            card.innerHTML =
                '<button class="vthumb" type="button" aria-label="Play ' + esc(v.title) + '">' + thumb(v) + '<span class="vplay"></span></button>' +
                '<div class="vinfo"><h3>' + esc(v.title) + '</h3><p>' + esc(v.client) + '</p>' +
                '<ul class="vtags">' + tags + '</ul>' +
                '<div class="vlinks"><button type="button" class="vwatch">Watch video</button></div></div>';

            var open = function (e) { openVideo(v, e.currentTarget); };
            card.querySelector(".vthumb").addEventListener("click", open);
            card.querySelector(".vwatch").addEventListener("click", open);
            grid.appendChild(card);
        });

        if (io) io.disconnect();
        [].forEach.call(grid.querySelectorAll("video"), function (vid) {
            vid.muted = true;
            if (io) io.observe(vid); else { vid._vis = true; sync(vid); }
        });
    }

    function buildFilters() {
        var cats = ["All"];
        VIDEOS.forEach(function (v) { if (cats.indexOf(v.category) < 0) cats.push(v.category); });
        if (cats.length <= 2) { filters.hidden = true; return; }
        cats.forEach(function (c, i) {
            var b = document.createElement("button");
            b.type = "button";
            b.textContent = c;
            if (i === 0) b.className = "on";
            b.addEventListener("click", function () {
                [].forEach.call(filters.children, function (x) { x.classList.remove("on"); });
                b.classList.add("on");
                render(c);
            });
            filters.appendChild(b);
        });
    }

    function openVideo(v, trigger) {
        lastFocus = trigger;
        var html;
        if (v.type === "youtube") {
            html = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) +
                '?autoplay=1&mute=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="' + esc(v.title) + '"></iframe>';
        } else if (v.type === "vimeo") {
            html = '<iframe src="https://player.vimeo.com/video/' + encodeURIComponent(v.id) +
                '?autoplay=1&muted=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="' + esc(v.title) + '"></iframe>';
        } else {
            html = '<video src="' + encodeURI(v.id) + '" controls controlslist="nodownload" disablepictureinpicture oncontextmenu="return false" autoplay muted playsinline></video>';
        }
        frame.className = "vframe" + (v.vertical ? " vtall" : "");
        frame.innerHTML = html;
        caption.textContent = v.title + " · " + v.client;
        modal.classList.add("open");
        syncAll();
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    }

    function closeVideo() {
        modal.classList.remove("open");
        syncAll();
        frame.innerHTML = ""; // stops playback
        document.body.style.overflow = "";
        if (lastFocus) lastFocus.focus();
    }

    closeBtn.addEventListener("click", closeVideo);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeVideo(); });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.classList.contains("open")) closeVideo();
    });

    buildFilters();
    render("All");
})();