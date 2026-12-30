// Lists the latest posts from the blog's feed, so this page needs no edit when a post is added.
// If the feed cannot be read, the page still has its link to the blog.
const FEED = 'https://ashwindmk.github.io/ashdcode-blog/index.xml';

function toEntry(item) {
  const text = (tag) => item.querySelector(tag)?.textContent ?? '';
  const link = document.createElement('a');
  link.href = text('link');
  link.textContent = text('title');
  const date = document.createElement('time');
  date.textContent = new Date(text('pubDate')).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const entry = document.createElement('li');
  entry.append(date, link);
  return entry;
}

async function showPosts() {
  const response = await fetch(FEED);
  if (!response.ok) throw new Error(`Blog feed returned ${response.status}`);
  const feed = new DOMParser().parseFromString(await response.text(), 'text/xml');
  const posts = [...feed.querySelectorAll('item')].filter((item) =>
    item.querySelector('link')?.textContent.includes('/posts/'));
  document.getElementById('posts').replaceChildren(...posts.map(toEntry));
}

showPosts().catch((error) => console.error('Could not list blog posts:', error));
