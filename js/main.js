// Simple helper: get students from localStorage
function getStudents() {
    let students = localStorage.getItem("students");
    if (!students) {
        // some dummy data for first time
        students = JSON.stringify([
            { id: "STU001", name: "Sarah Johnson", math: 95, science: 88, english: 78 },
            { id: "STU002", name: "Mike Thompson", math: 82, science: 91, english: 85 },
            { id: "STU003", name: "Emma Davis", math: 78, science: 82, english: 92 }
        ]);
        localStorage.setItem("students", students);
    }
    return JSON.parse(students);
}

function saveStudents(students) {
    localStorage.setItem("students", JSON.stringify(students));
}

// Fake login check (just store role and name)
function loginUser(role, userIdOrEmail) {
    localStorage.setItem("role", role);
    localStorage.setItem("userId", userIdOrEmail);
}

// simple function to get current user label
function getCurrentUserName() {
    const userId = localStorage.getItem("userId") || "User";
    if (userId.includes("@")) {
        return userId.split("@")[0];
    }
    return userId;
}