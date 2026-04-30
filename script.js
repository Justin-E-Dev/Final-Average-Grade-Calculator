const courseInput = document.getElementById("course-input");
const addBtn = document.querySelector(".add-btn");
const coursesContainer = document.querySelector(".courses-container");


addBtn.addEventListener("click", function() {
    const courseName = courseInput.value.trim();

    document.querySelector(".courses-container").innerHTML +=
        `<div class="course-container">
            <h2>${courseName}</h2>


            <div class="accordion" id="accordionExample">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
        Add Categories and Weights
      </button>
    </h2>
    <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div class="accordion-body">
        
            <input class="add-assignment" type="text" placeholder="Add category">
            <input class="add-assignment"  type="text" placeholder="Enter weight">
            <button class="add-to-log">Add to Log</button>

      </div>
    </div>
  </div>






            <div>
            <!-- Categories and corresponding weights will be added here -->
            </div>

            <div>
            <!-- Assignments and designated scores will be logged here -->
            </div

            <h3 class="course-container-h3">Enter Assignment Information Below:</h3>
            <div class="assignment-div">
            <input type="text" placeholder="Title">






            
            <input class="score-input" type="text">
            <p> / </p>
            <input class="score-input" type="text">
            <button class="add-btn">Add</button>
            </div>
        </div>`;

        courseInput.value = "";
        });

        /*
        document.querySelector(".courses-container").addEventListener("click", function(e) {
    if (e.target.classList.contains("add-to-log")) {
        const courseContainer = e.target.closest(".course-container");
        const category = courseContainer.querySelectorAll(".add-assignment")[0].value;
        const weight = courseContainer.querySelectorAll(".add-assignment")[1].value;
    }
});

*/