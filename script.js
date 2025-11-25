$(document).ready(function() {
  $("#registrationForm").submit(function(e) {
    e.preventDefault(); // prevent page reload

    // simple front-end validation
    if ($("#fullname").val() === "" || $("#email").val() === "" || $("#phone").val() === "") {
      alert("Please fill in all fields!");
      return;
    }

    // AJAX request to PHP file
    $.ajax({
      type: "POST",
      url: "submit.php",
      data: $(this).serialize(),
      success: function(response) {
        $("#result").html(response).fadeIn();
        $("#registrationForm")[0].reset(); // clear form
      },
      error: function() {
        alert("There was an error submitting your form.");
      }
    });
  });
});
