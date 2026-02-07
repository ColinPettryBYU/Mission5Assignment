$(document).ready(function () {
    var hourlyRate = 20;

    $("#calculateBtn").click(function () {
        var hoursValue = $("#hoursInput").val();
        var hours = parseFloat(hoursValue);

        // Validate that input is a positive number
        if (hoursValue === "" || isNaN(hours) || hours <= 0) {
            $("#errorMessage").text("Please enter a positive number of hours.").show();
            $("#totalOutput").val("");
            return;
        }

        // Hide error and calculate total
        $("#errorMessage").hide();
        var total = hours * hourlyRate;
        $("#totalOutput").val("$" + total.toFixed(2));
    });
});
