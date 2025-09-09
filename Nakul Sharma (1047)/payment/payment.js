// // $(document).ready(function() {
// //     $(".generate_qr").click(function() {
// //         $(".form").hide();
// //         $(".qr_code").show();
// //         var num = $(".number").val();
// //         var link = "upi://pay?pa=7828430319@ybl%26am=%26tn=" +num;
// //         var upi = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="+link;
// //         console.log(upi);
// //         $(".get_qr").attr("src", upi);
// //     });
// //     $(".download_now").click(function() {
// //         var name = $(".name").val();
// //         var num = $(".number").val();
// //         var email = $(".email").val();
// //         var id = $(".id").val();
// //         if (num != "" && name != "" && email != "" && id != "") {
// //            /* $.post("back.php",{name:name,num:num,email:email,id:id},function(res) {
// //                 if(res==1){

// //                 }
// //                 else{

// //                 }
// //             });*/
// //         } else {
// //             alert("Fill all fields correctly");
// //         }
// //     });
// // });

// $(document).ready(function() {
//     // Retrieve the total price from localStorage
//     const totalPrice = localStorage.getItem('totalPrice');

//     // Check if totalPrice exists and proceed
//     if (totalPrice) {
//         // When the "Generate QR" button is clicked
//         $(".generate_qr").click(function() {
//             $(".form").hide();
//             $(".qr_code").show();
            
//             // Get the user's phone number (or other info)
//             var num = $(".number").val();

//             // Create the UPI link with the total amount (retrieved from localStorage)
//             var link = "upi://pay?pa=7828430319@ybl&am=" + totalPrice + "&tn=" + num;
//             var upi = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(link);
            
//             // Display the generated QR code
//             $(".get_qr").attr("src", upi);
//         });
//     } else {
//         alert("Total price is missing. Please go back to checkout.");
//     }

//     // Handle form submission (for downloading or other actions)
//     $(".download_now").click(function() {
//         var name = $(".name").val();
//         var num = $(".number").val();
//         var email = $(".email").val();
//         var id = $(".id").val();

//         if (num != "" && name != "" && email != "" && id != "") {
//            /* $.post("back.php",{name:name,num:num,email:email,id:id},function(res) {
//                 if(res==1){

//                 }
//                 else{

//                 }
//             });*/
//         } else {
//             alert("Fill all fields correctly");
//         }
//     });
// });

$(document).ready(function() {
    // Retrieve the total price from localStorage
    const totalPrice = localStorage.getItem('totalPrice');
    
    // Handle the "Generate QR" button click
    $(".generate_qr").click(function() {
        $(".form").hide();
        $(".qr_code").show();

        // Get the user's phone number (or other info)
        var num = $(".number").val();

        // Create the UPI link with the total amount (retrieved from localStorage)
        var link = "upi://pay?pa=7828430319@ybl&am=" + totalPrice + "&tn=" + num;
        var upi = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(link);
        
        // Display the generated QR code
        $(".get_qr").attr("src", upi);
    });

    // Handle the "Download Now" button click (send bill via email)
    $(".download_now").click(function() {
        var name = $(".name").val();
        var num = $(".number").val();
        var email = $(".email").val();
        var id = $(".id").val();  // This could be the UTR

        if (num !== "" && name !== "" && email !== "" && id !== "") {
            // Send email using AJAX
            $.post("mail.php", {
                name: name,
                num: num,
                email: email,
                totalPrice: totalPrice,  // Send the total price from localStorage
                utr: id  // UTR/Transaction ID
            }, function(response) {
                if (response == "1") {
                    alert("Bill has been sent to your email!");
                } else {
                    alert("Failed to send the email. Please try again.");
                }
            });
        } else {
            alert("Please fill all fields correctly.");
        }
    });
});
