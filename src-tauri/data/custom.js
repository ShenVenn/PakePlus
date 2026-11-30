window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// very important, if you don't know what it is, don't touch it
// 非常重要，不懂代码不要动，这里可以解决80%的问题，也可以生产1000+的bug

const hookClick = (e) => {
    const origin = e.target.closest('a')
    const isBaseTargetBlank = document.querySelector(
        'head base[target="_blank"]'
    )
    console.log('origin', origin, isBaseTargetBlank)

    if (
        (origin && origin.href && origin.target === '_blank') ||
        (origin && origin.href && isBaseTargetBlank)
    ) {
        e.preventDefault()
        console.log('handle origin', origin)
        location.href = origin.href
    } else {
        console.log('not handle origin', origin)
    }
};

// Stream Tube - 5 Columns x 3 Rows (fixed card, auto row gap) + Black Theme + Hide Shorts + Compact Header
(function () {
    'use strict';

    // ===== Cấu hình: chỉnh ở đây =====
    const COLUMNS = 5;        // số video mỗi hàng
    const ROWS = 3;           // số hàng hiện trên một màn hình
    const TOP = 99;           // khoảng từ mép trên vùng web đến hàng video đầu tiên (px)
    const THUMB_H = 184;      // chiều cao thumbnail (px)
    const TEXT_H = 78;        // chiều cao phần chữ dưới thumbnail: tiêu đề + kênh + lượt xem (px)
    const GAP = 12;           // khoảng cách ngang giữa các video (px)
    const MASTHEAD_H = 44;    // chiều cao thanh logo + tìm kiếm + avatar (px)
    const CHIPS_H = 40;       // chiều cao thanh lọc "Tất cả, Âm nhạc..." (px)
    const CHIPS_SHIFT = 12;   // đẩy thanh lọc xuống cho ngang hàng với nút "Trang chủ" (px)
    const CHIPS_GAP = 14;     // khoảng đen giữa thanh lọc và video, giữ nguyên khi cuộn (px)
    const TITLE_SIZE = 14;    // cỡ chữ tiêu đề (px)
    const META_SIZE = 12;     // cỡ chữ tên kênh, lượt xem (px)
    const AVATAR_SIZE = 32;   // kích thước ảnh đại diện kênh (px)
    const THUMB_RADIUS = 10;  // bo góc thumbnail (px)
    const BG = '#000000';     // màu nền
    const THEATER_GAP = 12;   // khoảng đen giữa thanh trên và video ở chế độ rạp chiếu phim (px)
    const PLAYER_RADIUS = 12; // bo góc video ở chế độ rạp chiếu phim (px)
    // =================================

    const CARD_H = THUMB_H + 8 + TEXT_H; // chiều cao cả bộ: thumbnail + chữ
    const STYLE_ID = 'stream-tube-compact-layout';

    const CSS = `
        /* ===== Ẩn thanh cuộn (vẫn cuộn được bằng con lăn chuột) ===== */
        * {
            scrollbar-width: none !important;
        }
        *::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
        }

        /* ===== Nền đen thuần ===== */
        html,
        html[dark],
        :root {
            --yt-spec-base-background: ${BG} !important;
            --yt-spec-general-background-a: ${BG} !important;
            --yt-spec-general-background-b: ${BG} !important;
            --yt-spec-general-background-c: ${BG} !important;
            --yt-spec-raised-background: ${BG} !important;
            --yt-spec-menu-background: #0f0f0f !important;

            /* Thẻ cố định; khoảng cách giữa các hàng tự tính để vừa đúng ${ROWS} hàng */
            --st-card-h: ${CARD_H}px;
            --st-thumb-h: ${THUMB_H}px;
            --st-row-gap: calc((100vh - ${TOP}px) / ${ROWS} - ${CARD_H}px);
        }

        html,
        body,
        ytd-app,
        ytd-browse,
        ytd-two-column-browse-results-renderer,
        ytd-masthead,
        ytd-masthead #background,
        #masthead-container,
        ytd-feed-filter-chip-bar-renderer,
        ytd-feed-filter-chip-bar-renderer #chips-wrapper,
        tp-yt-app-drawer #guide-content,
        ytd-mini-guide-renderer {
            background: ${BG} !important;
            background-color: ${BG} !important;
        }

        /* ===== Thanh trên cùng gọn hơn ===== */
        html,
        ytd-app {
            --ytd-masthead-height: ${MASTHEAD_H}px !important;
        }

        ytd-masthead,
        ytd-masthead #container {
            height: ${MASTHEAD_H}px !important;
            min-height: ${MASTHEAD_H}px !important;
        }

        /* Xóa lớp mờ của thanh trên (trang chủ và khi xem video / chế độ rạp) */
        ytd-masthead::before,
        ytd-masthead::after,
        #masthead-container::before,
        #masthead-container::after,
        ytd-masthead #frosted-glass,
        ytd-watch-flexy #frosted-glass {
            display: none !important;
            background: transparent !important;
        }

        /* Nền thanh trên: cao đúng bằng thanh, không trong suốt */
        ytd-masthead #background {
            height: ${MASTHEAD_H}px !important;
            opacity: 1 !important;
        }

        /* Thanh lọc: ngang hàng với nút "Trang chủ" bên trái,
           cộng thêm ${CHIPS_GAP}px đen phía dưới để cuộn lên xuống vẫn cách video đúng ${CHIPS_GAP}px */
        ytd-feed-filter-chip-bar-renderer {
            height: ${CHIPS_H + CHIPS_SHIFT + CHIPS_GAP}px !important;
            min-height: ${CHIPS_H + CHIPS_SHIFT + CHIPS_GAP}px !important;
            box-sizing: border-box !important;
            background: ${BG} !important;
        }

        ytd-feed-filter-chip-bar-renderer #chips-wrapper {
            height: ${CHIPS_H + CHIPS_SHIFT + CHIPS_GAP}px !important;
            min-height: ${CHIPS_H + CHIPS_SHIFT + CHIPS_GAP}px !important;
            box-sizing: border-box !important;
            padding-top: ${CHIPS_SHIFT}px !important;
            background: ${BG} !important;
        }

        /* Xóa lớp kính mờ che phần trên của hàng video đầu tiên */
        #frosted-glass,
        ytd-feed-filter-chip-bar-renderer #frosted-glass,
        ytd-rich-grid-renderer #frosted-glass {
            display: none !important;
        }

        ytd-rich-grid-renderer > #header {
            background: transparent !important;
        }

        /* Khoảng cách 14px đã nằm trong thanh lọc nên ở đây để 0 */
        ytd-rich-grid-renderer #contents.ytd-rich-grid-renderer {
            padding-top: 0 !important;
            margin-top: 0 !important;
        }

        /* ===== Lưới video: ${COLUMNS} cột ===== */
        html,
        ytd-rich-grid-renderer,
        #contents.ytd-rich-grid-renderer {
            --ytd-rich-grid-items-per-row: ${COLUMNS} !important;
            --ytd-rich-grid-posts-per-row: ${COLUMNS} !important;
            --ytd-rich-grid-item-margin: ${GAP}px !important;
        }

        ytd-rich-grid-row,
        ytd-rich-grid-row > #contents {
            display: contents !important;
        }

        /* Thẻ video: cả bộ (thumbnail + tiêu đề + phụ đề) cao cố định */
        ytd-rich-item-renderer[rendered-from-rich-grid] {
            width: calc(100% / ${COLUMNS} - ${GAP}px - 0.01px) !important;
            height: var(--st-card-h) !important;
            margin: 0 ${GAP / 2}px var(--st-row-gap) !important;
            box-sizing: border-box !important;
            overflow: hidden !important;
        }

        /* Thumbnail: cao cố định, ảnh tự cắt mép cho vừa khung */
        ytd-rich-item-renderer ytd-thumbnail,
        ytd-rich-item-renderer yt-thumbnail-view-model {
            display: block !important;
            width: 100% !important;
            height: var(--st-thumb-h) !important;
            max-height: var(--st-thumb-h) !important;
            aspect-ratio: auto !important;
            padding: 0 !important;
            overflow: hidden !important;
            border-radius: ${THUMB_RADIUS}px !important;
        }

        ytd-rich-item-renderer ytd-thumbnail a#thumbnail,
        ytd-rich-item-renderer ytd-thumbnail yt-image,
        ytd-rich-item-renderer yt-thumbnail-view-model > div {
            width: 100% !important;
            height: 100% !important;
        }

        ytd-rich-item-renderer ytd-thumbnail img,
        ytd-rich-item-renderer yt-thumbnail-view-model img {
            width: 100% !important;
            height: 100% !important;
            object-fit: cover !important;
        }

        /* Phần chữ: chiều cao cố định */
        ytd-rich-item-renderer #details,
        ytd-rich-item-renderer .yt-lockup-view-model-wiz__content-image + div,
        ytd-rich-item-renderer .yt-lockup-metadata-view-model-wiz,
        ytd-rich-item-renderer yt-lockup-metadata-view-model {
            margin-top: 8px !important;
            height: ${TEXT_H}px !important;
            max-height: ${TEXT_H}px !important;
            overflow: hidden !important;
        }

        /* Tiêu đề tối đa 2 dòng */
        ytd-rich-item-renderer #video-title,
        ytd-rich-item-renderer .yt-lockup-metadata-view-model-wiz__title,
        ytd-rich-item-renderer .yt-lockup-metadata-view-model__title {
            font-size: ${TITLE_SIZE}px !important;
            line-height: ${TITLE_SIZE + 6}px !important;
            max-height: ${(TITLE_SIZE + 6) * 2}px !important;
            -webkit-line-clamp: 2 !important;
        }

        /* Tên kênh, lượt xem, thời gian đăng */
        ytd-rich-item-renderer ytd-video-meta-block,
        ytd-rich-item-renderer #channel-name,
        ytd-rich-item-renderer #metadata-line,
        ytd-rich-item-renderer .yt-content-metadata-view-model-wiz__metadata-text,
        ytd-rich-item-renderer .yt-content-metadata-view-model__metadata-text {
            font-size: ${META_SIZE}px !important;
            line-height: ${META_SIZE + 6}px !important;
        }

        /* Ảnh đại diện kênh */
        ytd-rich-item-renderer #avatar-container,
        ytd-rich-item-renderer #avatar-link yt-img-shadow,
        ytd-rich-item-renderer .yt-lockup-view-model-wiz__content-image yt-avatar-shape {
            width: ${AVATAR_SIZE}px !important;
            height: ${AVATAR_SIZE}px !important;
        }

        /* ===== Chế độ rạp chiếu phim (T): chừa khoảng cách phía trên video ===== */
        ytd-watch-flexy {
            transition: padding-top 0.25s ease !important;
        }

        ytd-watch-flexy[theater]:not([fullscreen]) {
            padding-top: ${THEATER_GAP}px !important;
        }

        /* ===== Bo góc video (luôn bật trừ toàn màn hình, nên chuyển chế độ không bị giật) ===== */
        ytd-watch-flexy:not([fullscreen]) video.html5-main-video {
            border-radius: ${PLAYER_RADIUS}px !important;
            transition: border-radius 0.25s ease !important;
        }

        /* ===== Ẩn Shorts ===== */
        ytd-reel-shelf-renderer,
        ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
        ytd-rich-section-renderer:has(ytm-shorts-lockup-view-model),
        ytd-rich-section-renderer:has(ytm-shorts-lockup-view-model-v2),
        ytd-rich-item-renderer:has(a[href^="/shorts/"]),
        ytd-video-renderer:has(a[href^="/shorts/"]),
        ytd-grid-video-renderer:has(a[href^="/shorts/"]),
        ytd-compact-video-renderer:has(a[href^="/shorts/"]),
        yt-lockup-view-model:has(a[href^="/shorts/"]),
        ytm-shorts-lockup-view-model,
        ytm-shorts-lockup-view-model-v2,
        ytd-guide-entry-renderer:has(a[title="Shorts"]),
        ytd-mini-guide-entry-renderer[aria-label="Shorts"],
        yt-tab-shape[tab-title="Shorts"] {
            display: none !important;
        }
    `;

    function applyLayout() {
        if (!document.head || document.getElementById(STYLE_ID)) return;

        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = CSS;
        document.head.appendChild(style);
    }

    function init() {
        applyLayout();
        // Chỉ theo dõi <head>, nếu thẻ style bị xóa thì thêm lại
        new MutationObserver(applyLayout).observe(document.head, {
            childList: true
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();

// Handle new windows
window.open = function (url, target, features) {
    console.log('open', url, target, features)
    location.href = url
};

document.addEventListener('click', hookClick, { capture: true });