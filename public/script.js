const form = document.getElementById("commentForm");
const commentsList = document.getElementById("commentsList");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;

  const response = await fetch("/api/comments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, message })
  });

  const data = await response.json();

  if (!response.ok) {
    alert(data.error);
    return;
  }

  form.reset();
  loadComments();
});

async function loadComments() {
  const response = await fetch("/api/comments");
  const comments = await response.json();

  commentsList.innerHTML = "";

  comments.reverse().forEach(comment => {
    const div = document.createElement("div");
    div.classList.add("comment");

    div.innerHTML = `
      <strong>${comment.name}</strong>
      <p>${comment.message}</p>
    `;

    commentsList.appendChild(div);
  });
}


loadComments();
