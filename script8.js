$(document).ready(function() {
    $("#review-form").submit(function(event) {
        event.preventDefault(); 

        const movieName = $("#movie-name").val();
        const rating = $("#rating").val();
        const review = $("#review").val();

        // Check if all fields are filled
        if (movieName && rating && review) {
            // If all fields are filled, reset the form
            $(this).trigger("reset"); // Reset the form fields

            // Display success message in #form-message
            $("#form-message").html('<div class="alert alert-success">Thank you for your review! We appreciate your feedback.</div>');
        } else {
            // If any field is missing, display an error message
            $("#form-message").html('<div class="alert alert-danger">Please fill out all fields.</div>');
        }
    });
});