let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

function addWorkout() {
    const exercise = document.getElementById("exercise").value;
    const duration = parseInt(document.getElementById("duration").value);
    const calories = parseInt(document.getElementById("calories").value);

    if (!exercise || !duration || !calories) {
        alert("Please fill all fields");
        return;
    }

    const workout = {
        exercise,
        duration,
        calories
    };

    workouts.push(workout);
    localStorage.setItem("workouts", JSON.stringify(workouts));

    displayWorkouts();
}

function displayWorkouts() {
    const workoutList = document.getElementById("workoutList");
    workoutList.innerHTML = "";

    let totalMinutes = 0;
    let totalCalories = 0;

    workouts.forEach((workout, index) => {
        totalMinutes += workout.duration;
        totalCalories += workout.calories;

        const li = document.createElement("li");
        li.textContent = `${workout.exercise} - ${workout.duration} mins - ${workout.calories} cal`;
        workoutList.appendChild(li);
    });

    document.getElementById("totalWorkouts").textContent = workouts.length;
    document.getElementById("totalMinutes").textContent = totalMinutes;
    document.getElementById("totalCalories").textContent = totalCalories;

    updateProgress(totalCalories);
}

function updateProgress(calories) {
    let goal = 500; // daily goal
    let percentage = (calories / goal) * 100;
    if (percentage > 100) percentage = 100;

    document.getElementById("calorieProgress").style.width = percentage + "%";
}

displayWorkouts();