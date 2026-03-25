// FEED POSTS
const posts = [
    {
        user: "Fitness Guru",
        text: "Stay strong 💪 Consistency is key!",
        img: "https://source.unsplash.com/500x300/?gym"
    },
    {
        user: "Traveler",
        text: "Exploring the world 🌍",
        img: "https://source.unsplash.com/500x300/?travel"
    }
];

// NEWS (REALISTIC STYLE)
const news = [
    {
        title: "AI is transforming global industries",
        source: "Tech News",
        img: "https://source.unsplash.com/500x300/?technology"
    },
    {
        title: "Climate change impacts rising worldwide",
        source: "World News",
        img: "https://source.unsplash.com/500x300/?climate"
    },
    {
        title: "Sports events bring nations together",
        source: "Sports News",
        img: "https://source.unsplash.com/500x300/?sports"
    }
];

// LOAD FEED
function loadFeed() {
    const feed = document.getElementById("feed");
    feed.innerHTML = "";

    posts.forEach(p => {
        feed.innerHTML += `
        <div class="post">
            <h4>${p.user}</h4>
            <img src="${p.img}">
            <p>${p.text}</p>

            <div class="actions">
                <button onclick="like(this)">❤️ Like</button>
                <button onclick="comment()">💬 Comment</button>
                <button onclick="share()">🔁 Share</button>
            </div>
        </div>`;
    });
}

// LOAD NEWS
function loadNews() {
    const newsDiv = document.getElementById("news");
    newsDiv.innerHTML = "";

    news.forEach(n => {
        newsDiv.innerHTML += `
        <div class="post">
            <h4>${n.source}</h4>
            <img src="${n.img}">
            <p>${n.title}</p>
        </div>`;
    });
}

// NAVIGATION
function showPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
    document.getElementById(page).classList.remove("hidden");
}

// ACTIONS
function like(btn) {
    btn.innerHTML = "❤️ Liked";
}

function comment() {
    let c = prompt("Write comment:");
    if (c) alert("Comment added");
}

function share() {
    alert("Post shared!");
}

// INIT
loadFeed();
loadNews();
