document.addEventListener("DOMContentLoaded", function () {
	updateLoginLinks();
});
//================ header =====================

// Nav Active State
document.querySelectorAll(".navbar li").forEach((li) => {
	li.addEventListener("click", function () {
		document.querySelector(".navbar li.active").classList.remove("active");
		this.classList.add("active");
	});
});

//=====================================
document.addEventListener("DOMContentLoaded", () => {
	const slides = document.querySelectorAll(".slide");
	let index = 0;
	slides[index].classList.add("active");

	function showSlide(newIndex) {
		slides[index].classList.remove("active");
		index = (newIndex + slides.length) % slides.length;
		slides[index].classList.add("active");
	}

	document.getElementById("heroNext").addEventListener("click", () => {
		showSlide(index + 1);
	});

	document.getElementById("heroPrev").addEventListener("click", () => {
		showSlide(index - 1);
	});

	setInterval(() => {
		showSlide(index + 1);
	}, 4000);
});

// ============= footer

const scrollBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
	if (
		document.body.scrollTop > 200 ||
		document.documentElement.scrollTop > 200
	) {
		scrollBtn.style.display = "block";
	} else {
		scrollBtn.style.display = "none";
	}
};

scrollBtn.onclick = function () {
	window.scrollTo({ top: 0, behavior: "smooth" });
};

// Login/Logout swap
function updateLoginLinks() {
	const user = JSON.parse(localStorage.getItem("user"));
	document.querySelectorAll("#top-links").forEach(function (nav) {
		let html = "";
		if (user && user.loggedIn) {
			html += '<a href="#" id="logout-link">Log Out</a>';
		} else {
			html += '<a href="login.html" id="login-link">Login</a>';
		}
		html += '<a href="custom.html">Customer Service</a>';
		html += '<a href="profile.html">Profile</a>';
		html += '<a href="order.html">Order</a>';
		html += '<a href="feedback.html">Feedback</a>';
		html += '<a href="admin_access.html">Admin</a>';
		nav.innerHTML = html;
	});
	// Logout click
	document.querySelectorAll("#logout-link").forEach(function (link) {
		link.onclick = function (e) {
			e.preventDefault();
			localStorage.setItem("user", JSON.stringify({ loggedIn: false }));
			updateLoginLinks();
		};
	});
}

function admin_Validation() {
	let name = document.getElementById("admin-name").value;
	let pass = document.getElementById("admin-pass").value;

	if (name === "admin" && pass === "1234") {
		// Redirect to panel.html
		window.location.href = "panel.html";
		return false;
	} else {
		alert("Invalid login");
		return false; // stay on the same page
	}
}
