
/* =========================================
   HCODE - COMPLETE JAVASCRIPT
   No progress tracking or student accounts
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* -------------------------------------
       1. MOBILE NAVIGATION
    ------------------------------------- */

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    function closeMenu() {
        if (!menuToggle || !mainNav) return;

        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            if (
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }


    /* -------------------------------------
       2. HEADER SCROLL EFFECT
    ------------------------------------- */

    const header = document.querySelector(".site-header");

    function updateHeader() {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 25);
        }
    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });


    /* -------------------------------------
       3. AUTOMATIC COPYRIGHT YEAR
    ------------------------------------- */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* -------------------------------------
       4. CHAPTER ACCORDION
    ------------------------------------- */

    const chapterCards = document.querySelectorAll(".chapter-card");

    chapterCards.forEach(card => {

        const toggle = card.querySelector(".chapter-toggle");
        const content = card.querySelector(".chapter-content");

        if (!toggle || !content) return;

        toggle.addEventListener("click", () => {

            const shouldOpen = !card.classList.contains("open");

            // Close all chapter sections first.
            chapterCards.forEach(otherCard => {

                otherCard.classList.remove("open");

                const otherToggle =
                    otherCard.querySelector(".chapter-toggle");

                const otherContent =
                    otherCard.querySelector(".chapter-content");

                if (otherToggle) {
                    otherToggle.setAttribute("aria-expanded", "false");
                }

                if (otherContent) {
                    otherContent.hidden = true;
                }
            });

            // Open the selected chapter.
            if (shouldOpen) {
                card.classList.add("open");
                toggle.setAttribute("aria-expanded", "true");
                content.hidden = false;
            }

        });

    });


    /* -------------------------------------
       5. CHAPTER SEARCH
    ------------------------------------- */

    const chapterSearch = document.getElementById("chapterSearch");
    const noResults = document.getElementById("noResults");
    const chapterCount = document.getElementById("chapterCount");

    function searchChapters() {

        if (!chapterSearch) return;

        const searchValue = chapterSearch.value
            .trim()
            .toLowerCase();

        let visibleCount = 0;

        chapterCards.forEach(card => {

            const searchableText = (
                (card.dataset.search || "") + " " + card.textContent
            ).toLowerCase();

            const matches = searchableText.includes(searchValue);

            card.hidden = !matches;

            if (matches) {
                visibleCount++;
            } else {

                // Close a chapter if it no longer matches the search.
                card.classList.remove("open");

                const toggle =
                    card.querySelector(".chapter-toggle");

                const content =
                    card.querySelector(".chapter-content");

                if (toggle) {
                    toggle.setAttribute("aria-expanded", "false");
                }

                if (content) {
                    content.hidden = true;
                }
            }

        });

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }

        if (chapterCount) {
            chapterCount.textContent =
                `${visibleCount} of ${chapterCards.length} chapters`;
        }
    }

    if (chapterSearch) {

        chapterSearch.addEventListener("input", searchChapters);

        // Ctrl + K or Cmd + K focuses the chapter search.
        document.addEventListener("keydown", event => {

            const isSearchShortcut =
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k";

            if (isSearchShortcut) {
                event.preventDefault();
                chapterSearch.focus();
            }

        });

        // Display the initial chapter count.
        searchChapters();
    }


    /* -------------------------------------
       6. PDF PREVIEW MODAL
    ------------------------------------- */

    const pdfModal = document.getElementById("pdfModal");
    const pdfFrame = document.getElementById("pdfFrame");
    const pdfModalTitle = document.getElementById("pdfModalTitle");

    const pdfOpenNew = document.getElementById("pdfOpenNew");
    const pdfDownload = document.getElementById("pdfDownload");
    const pdfClose = document.getElementById("pdfClose");

    const previewButtons =
        document.querySelectorAll(".pdf-preview-btn");

    let previousFocus = null;

    function openPdf(button) {

        if (!pdfModal || !pdfFrame) return;

        const pdfPath = button.dataset.pdf;
        const pdfTitle = button.dataset.title || "Document Preview";

        if (!pdfPath) {
            alert("The PDF file path is missing.");
            return;
        }

        previousFocus = document.activeElement;

        if (pdfModalTitle) {
            pdfModalTitle.textContent = pdfTitle;
        }

        if (pdfOpenNew) {
            pdfOpenNew.href = pdfPath;
        }

        if (pdfDownload) {
            pdfDownload.href = pdfPath;
            pdfDownload.setAttribute("download", "");
        }

        pdfModal.classList.add("active");
        pdfModal.setAttribute("aria-hidden", "false");

        document.body.classList.add("pdf-modal-open");

        // Load the selected PDF in the preview window.
        pdfFrame.src = pdfPath;

        if (pdfClose) {
            pdfClose.focus();
        }
    }


    function closePdf() {

        if (!pdfModal || !pdfFrame) return;

        pdfModal.classList.remove("active");
        pdfModal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("pdf-modal-open");

        // Stop the PDF viewer when the modal closes.
        pdfFrame.src = "about:blank";

        if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
        }

    }


    // Attach preview actions to all PDF preview buttons.
    previewButtons.forEach(button => {

        button.addEventListener("click", () => {
            openPdf(button);
        });

    });


    // Close button.
    if (pdfClose) {
        pdfClose.addEventListener("click", closePdf);
    }


    // Close when the dark overlay is clicked.
    if (pdfModal) {

        const overlay =
            pdfModal.querySelector("[data-close-pdf]");

        if (overlay) {
            overlay.addEventListener("click", closePdf);
        }

    }


    /* -------------------------------------
       7. PDF MODAL KEYBOARD SUPPORT
    ------------------------------------- */

    document.addEventListener("keydown", event => {

        if (!pdfModal || !pdfModal.classList.contains("active")) {
            return;
        }

        // Escape closes the PDF preview.
        if (event.key === "Escape") {
            closePdf();
            return;
        }

        // Keep keyboard focus inside the modal.
        if (event.key === "Tab") {

            const focusableElements = pdfModal.querySelectorAll(
                'button:not([disabled]), a[href], input:not([disabled])'
            );

            if (focusableElements.length === 0) return;

            const firstElement = focusableElements[0];
            const lastElement =
                focusableElements[focusableElements.length - 1];

            if (
                event.shiftKey &&
                document.activeElement === firstElement
            ) {
                event.preventDefault();
                lastElement.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {
                event.preventDefault();
                firstElement.focus();
            }

        }

    });


    /* -------------------------------------
       8. SMOOTH SCROLL FOR PAGE LINKS
    ------------------------------------- */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* -------------------------------------
       9. CURRENT PAGE NAVIGATION
    ------------------------------------- */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".main-nav a").forEach(link => {

        const href = link.getAttribute("href");

        if (!href) return;

        const linkPage = href.split("#")[0];

        if (
            linkPage === currentPage &&
            !href.startsWith("#")
        ) {
            link.classList.add("active");
        }

    });


    /* -------------------------------------
       10. WEBSITE READY
    ------------------------------------- */

    console.log("HCode website loaded successfully.");

});
