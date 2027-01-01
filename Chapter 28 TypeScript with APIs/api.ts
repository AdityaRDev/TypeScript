interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const reloadBtn = document.querySelector<HTMLButtonElement>("#reloadBtn");
const statusEl = document.querySelector<HTMLParagraphElement>("#status");
const postsContainer = document.querySelector<HTMLDivElement>("#postsContainer");

async function fetchPosts(): Promise<Post[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as Post[];
}

function renderPosts(posts: Post[]): void {
  if (!postsContainer) return;

  postsContainer.replaceChildren();

  for (const post of posts) {
    const article = document.createElement("article");
    const title = document.createElement("h3");
    const body = document.createElement("p");

    title.textContent = post.title;
    body.textContent = post.body;

    article.append(title, body);
    postsContainer.appendChild(article);
  }
}

async function loadPosts(): Promise<void> {
  if (!statusEl || !postsContainer) return;

  statusEl.textContent = "Loading posts...";
  postsContainer.replaceChildren();

  try {
    const posts = await fetchPosts();
    console.log("Fetched posts:", posts); // quick console check
    renderPosts(posts);
    statusEl.textContent = `Loaded ${posts.length} posts.`;
  } catch (error: unknown) {
    statusEl.textContent =
      error instanceof Error ? error.message : "Something went wrong while loading posts.";
  }
}

reloadBtn?.addEventListener("click", () => {
  void loadPosts();
});

void loadPosts();