$(document).ready(function() {

    // 🟦 Tab Switch Functionality
    $(".tab-btn").click(function() {
        $(".tab-btn").removeClass("active");
        $(this).addClass("active");

        $(".tab-content").removeClass("active").hide();
        $("#" + $(this).data("tab")).fadeIn().addClass("active");
    });

    // 💰 GST Calculator Logic
    $("#calculateGST").click(function() {
        let amount = parseFloat($("#amount").val());
        let gstRate = parseFloat($("#gstRate").val());

        if (isNaN(amount) || gstRate === 0) {
            alert("Please enter valid amount and select GST rate!");
            return;
        }

        let gstAmount = (amount * gstRate) / 100;
        let totalAmount = amount + gstAmount;

        $("#actualAmount").text(amount.toFixed(2)).fadeIn();
        $("#gstAmount").text(gstAmount.toFixed(2)).fadeIn();
        $("#totalAmount").text(totalAmount.toFixed(2)).fadeIn();

        $(".gst-result").slideDown().css("background", "#e6f7ff");
    });

    $("#amount, #gstRate").change(function() {
        $(".gst-result").slideUp();
    });

    // 🍰 Cake Order Logic
    $("#calculateCake").click(function() {
        let cakePrice = parseFloat($("#cakeType").val());
        let qty = parseInt($("#quantity").val());
        let addonTotal = 0;

        $(".addon:checked").each(function() {
            addonTotal += parseFloat($(this).val());
        });

        if (isNaN(cakePrice) || cakePrice === 0 || isNaN(qty) || qty <= 0) {
            alert("Please select cake type and enter valid quantity!");
            return;
        }

        let total = (cakePrice + addonTotal) * qty;

        $("#cakePrice").text(cakePrice.toFixed(2));
        $("#addonTotal").text(addonTotal.toFixed(2));
        $("#qty").text(qty);
        $("#grandTotal").text(total.toFixed(2));

        $(".cake-result").slideDown().fadeIn("slow").css("border", "2px solid #e91e63");
    });

    $("#resetCake").click(function() {
        $("input[type='number']").val('');
        $("select").val("0");
        $(".addon").prop("checked", false);
        $(".cake-result").fadeOut();
    });

    $("#cakeType, #quantity, .addon").change(function() {
        $(".cake-result").slideUp();
    });

});
