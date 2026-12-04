// =========================================================
// CONFIGURATION: Replace with your WhatsApp business number
// Format: Country Code + Number (no '+' or spaces)
// =========================================================
const WHATSAPP_NUMBER = "919876543210";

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
    nav: true,
    dots: true,
    autoplay: false,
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

  // 3. Build Live WhatsApp Message Preview
  function buildWhatsAppMessage() {
    const name = $("#custName").val().trim() || "[Your Name / Company]";
    const city = $("#custCity").val().trim() || "[Your City]";
    const product = $("#tapeType").val();
    const qty = $("#tapeQty").val().trim() || "[Quantity Needed]";
    const notes = $("#custNotes").val().trim();

    let message = `Hello! I would like to inquire about *Wonder 555 Transparent Packing Tape*.\n\n`;
    message += `*Name / Company:* ${name}\n`;
    message += `*Location:* ${city}\n`;
    message += `*Tape Variant:* ${product}\n`;
    message += `*Required Quantity:* ${qty}\n`;
    if (notes) {
      message += `*Additional Notes:* ${notes}\n`;
    }
    message += `\nPlease share your best price quote and availability.`;

    $("#livePreviewText").text(message);
    return message;
  }

  // Update live preview on any input change
  $("#custName, #custCity, #tapeType, #tapeQty, #custNotes").on("input change", buildWhatsAppMessage);
  buildWhatsAppMessage();

  // 4. Select Variant Button -> Pre-fill form & smooth scroll to inquiry
  $(document).on("click", ".select-variant-btn", function () {
    const selectedProduct = $(this).data("product");
    $("#tapeType").val(selectedProduct);
    buildWhatsAppMessage();

    $("html, body").animate(
      { scrollTop: $("#inquiry").offset().top - 70 },
      500
    );
    $("#custName").focus();
  });

  // 5. Submit Form -> Open WhatsApp Web / App
  $("#whatsappQuoteForm").on("submit", function (e) {
    e.preventDefault();
    const finalMessage = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMessage)}`;
    window.open(waUrl, "_blank");
  });

  // 6. Floating WhatsApp Quick Chat Button
  $("#floatingWaBtn").on("click", function () {
    const quickMsg = "Hello! I visited your website and want to inquire about Wonder 555 Transparent Packing Tape.";
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(quickMsg)}`;
    window.open(waUrl, "_blank");
  });
});