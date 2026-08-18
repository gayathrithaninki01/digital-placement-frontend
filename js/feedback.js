document.addEventListener("DOMContentLoaded", function () {

    const form =
        document.getElementById(
            "feedbackForm"
        );


    if (!form) return;


    form.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();


            const rating =
                document.querySelector(
                    'input[name="rating"]:checked'
                );


            const type =
                document.getElementById(
                    "feedbackType"
                ).value;


            const message =
                document.getElementById(
                    "feedbackMessage"
                ).value.trim();


            if (!rating) {

                alert(
                    "Please select a rating."
                );

                return;

            }


            const feedback =
                JSON.parse(
                    localStorage.getItem(
                        "feedback"
                    )
                ) || [];


            feedback.push({

                rating: rating.value,

                type,

                message,

                date:
                    new Date()
                    .toLocaleDateString()

            });


            localStorage.setItem(
                "feedback",
                JSON.stringify(feedback)
            );


            document.getElementById(
                "feedbackMessageBox"
            ).innerHTML = `

                <div class="feedback-success">

                    Thank you. Your feedback has
                    been submitted successfully.

                </div>

            `;


            form.reset();

        }
    );

});