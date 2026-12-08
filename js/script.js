// =========================================================
// CONFIGURATION: Replace with your WhatsApp business number
// Format: Country Code + Number (no '+' or spaces)
// =========================================================
const WHATSAPP_NUMBER = "919876543210";

// Exact Price Lookup Table (in INR ₹)
const PRICE_CHART = {
  "1 Inch": {
    "60 Meter": { "1 Piece": 22, "3 Pieces": 65, "12 Pieces": 250 },
    "80 Meter": { "1 Piece": 30, "3 Pieces": 90, "12 Pieces": 335 },
    "100 Meter": { "1 Piece": 35, "3 Pieces": 105, "12 Pieces": 420 }
  },
  "2 Inch": {
    "60 Meter": { "1 Piece": 42, "3 Pieces": 125, "6 Pieces": 250 },
    "80 Meter": { "1 Piece": 56, "3 Pieces": 165, "6 Pieces": 335 },
    "100 Meter": { "1 Piece": 70, "3 Pieces": 210, "6 Pieces": 420 }
  }
};

$(document).ready(function () {
  // 1. Initialize Hero Product Image Owl Carousel
  const $heroCarousel = $("#heroProductCarousel");
  $heroCarousel.owlCarousel({
    items: 1,
    loop: true,
    margin: 15,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
    smartSpeed: 600,
    navText: [
      '<i class="bi bi-chevron-left"></i>',
      '<i class="bi bi-chevron-right"></i>'
    ]
  });

  // Update caption when Hero Owl Carousel slides
  $heroCarousel.on("changed.owl.carousel", function (event) {
    const currentIndex = event.item.index;
    const $activeImg = $(event.target).find(".owl-item").eq(currentIndex).find("img");
    const caption = $activeImg.data("caption") || "Wonder 555 Transparent Packing Tape";
    $("#carouselCaption").text(caption);
  });

  // Zoom / Lightbox trigger for Hero Carousel images
  const zoomModal = new bootstrap.Modal(document.getElementById("imageZoomModal"));

  $(document).on("click", ".carousel-hero-img", function () {
    const src = $(this).attr("src");
    const caption = $(this).data("caption") || "Wonder 555 Tape";
    $("#modalZoomImg").attr("src", src);
    $("#modalImageTitle").text(caption);
    zoomModal.show();
  });

  $("#zoomCurrentBtn").on("click", function () {
    const $activeImg = $("#heroProductCarousel .owl-item.active img");
    $("#modalZoomImg").attr("src", $activeImg.attr("src"));
    $("#modalImageTitle").text($activeImg.data("caption") || "Wonder 555 Tape");
    zoomModal.show();
  });

  // 2. Initialize Product Variants Owl Carousel
  $("#variantsCarousel").owlCarousel({
    loop: true,
    margin: 24,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 4000,
    navText: [
      '<i class="bi bi-chevron-left"></i>',
      '<i class="bi bi-chevron-right"></i>'
    ],
    responsive: {
      0: { items: 1 },
      768: { items: 2 },
      992: { items: 3 }
    }
  });

  // 3. Dynamically update Pack Options when Width changes (12 Pcs for 1 Inch vs 6 Pcs for 2 Inch)
  function updatePackDropdown(preferredPack = null) {
    const width = $("#tapeWidth").val();
    const $packSelect = $("#tapePack");
    const currentSelection = preferredPack || $packSelect.val();

    $packSelect.empty();
    $packSelect.append('<option value="1 Piece">Single Roll (1 Pc)</option>');
    $packSelect.append('<option value="3 Pieces">3-Piece Pack (3 Pcs)</option>');

    if (width === "1 Inch") {
      $packSelect.append('<option value="12 Pieces">12-Piece Pack (12 Pcs)</option>');
      if (currentSelection === "12 Pieces" || currentSelection === "6 Pieces") {
        $packSelect.val("12 Pieces");
      } else {
        $packSelect.val(currentSelection);
      }
    } else {
      $packSelect.append('<option value="6 Pieces">6-Piece Pack (6 Pcs)</option>');
      if (currentSelection === "6 Pieces" || currentSelection === "12 Pieces") {
        $packSelect.val("6 Pieces");
      } else {
        $packSelect.val(currentSelection);
      }
    }
  }

  // 4. Calculate Price & Build Live WhatsApp Message Preview
  function buildWhatsAppMessage() {
    const name = $("#custName").val().trim() || "[Your Name / Shop]";
    const city = $("#custCity").val().trim() || "[Your Area / City]";
    const width = $("#tapeWidth").val();
    const length = $("#tapeLength").val();
    const pack = $("#tapePack").val();
    const qty = Math.max(1, parseInt($("#tapeQty").val(), 10) || 1);
    const notes = $("#custNotes").val().trim();

    const unitRate = PRICE_CHART[width][length][pack];
    const totalAmount = unitRate * qty;

    // Update UI Price Badges
    $("#unitRateLabel").text(`₹${unitRate} / ${pack === "1 Piece" ? "roll" : "pack"}`);
    $("#totalPriceDisplay").text(`₹${totalAmount}`);

    let message = `Hello! I want to place an order / inquiry for *Wonder 555 Transparent Packing Tape*.\n\n`;
    message += `*Name / Shop:* ${name}\n`;
    message += `*Location:* ${city}\n`;
    message += `*Tape Size:* ${width} × ${length}\n`;
    message += `*Pack Option:* ${pack} (₹${unitRate} each)\n`;
    message += `*Order Quantity:* ${qty} ${pack === "1 Piece" ? "Roll(s)" : "Pack(s)"}\n`;
    message += `*Estimated Total:* ₹${totalAmount}\n`;

    if (notes) {
      message += `*Notes:* ${notes}\n`;
    }
    message += `\nPlease confirm availability and delivery details.`;

    $("#livePreviewText").text(message);
    return message;
  }

  // Event listeners for form inputs
  $("#tapeWidth").on("change", function () {
    updatePackDropdown();
    buildWhatsAppMessage();
  });

  $("#custName, #custCity, #tapeLength, #tapePack, #tapeQty, #custNotes").on("input change", buildWhatsAppMessage);

  // Initialize defaults
  updatePackDropdown("6 Pieces");
  buildWhatsAppMessage();

  // 5. Select Variant Button from Carousel or Table -> Auto-fill Calculator & Scroll
  $(document).on("click", ".select-variant-btn", function () {
    const width = $(this).data("width");
    const length = $(this).data("length");
    const pack = $(this).data("pack");

    $("#tapeWidth").val(width);
    updatePackDropdown(pack);
    $("#tapeLength").val(length);
    $("#tapeQty").val(1);
    buildWhatsAppMessage();

    $("html, body").animate(
      { scrollTop: $("#inquiry").offset().top - 70 },
      500
    );
    $("#custName").focus();
  });

  // 6. Submit Form -> Open WhatsApp Web / App
  $("#whatsappQuoteForm").on("submit", function (e) {
    e.preventDefault();
    const finalMessage = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMessage)}`;
    window.open(waUrl, "_blank");
  });

  // 7. Floating WhatsApp Quick Chat Button
  $("#floatingWaBtn").on("click", function () {
    const quickMsg = "Hello! I visited your website and want to inquire about Wonder 555 Transparent Packing Tape (1 Inch / 2 Inch).";
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(quickMsg)}`;
    window.open(waUrl, "_blank");
  });
});