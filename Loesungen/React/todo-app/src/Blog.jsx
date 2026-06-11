import { useState } from 'react';

function Blog() {
  // Ein hartcodiertes Array von Blog-Posts als Muster für "Array als Objekt mit ID".
  const [posts] = useState([
    {
      id: 1,
      title: 'Erste Blog Post',
      content: 'Dies ist der Inhalt des ersten Blog-Posts. Lorem ipsum dolor sit amet.'
    },
    {
      id: 2,
      title: 'Zweite Blog Post',
      content: 'Dies ist der Inhalt des zweiten Blog-Posts. Consectetur adipiscing elit.'
    },
    {
      id: 3,
      title: 'Dritte Blog Post',
      content: 'Dies ist der Inhalt des dritten Blog-Posts. Sed do eiusmod tempor incididunt.'
    }
  ]);

  // selectedPostId merkt sich, welcher Blog-Post aktuell ausgewählt ist.
  const [selectedPostId, setSelectedPostId] = useState(posts[0].id);

  // Mit find() wird der aktuell ausgewählte Post aus dem Array gesucht.
  const selectedPost = posts.find(post => post.id === selectedPostId);

  return (
    <div style={{ display: 'flex', gap: '20px', padding: '20px' }}>
      {/* Sidebar */}
      <div style={{ flex: 1, borderRight: '1px solid #ccc', paddingRight: '20px' }}>
        <h2>Blog Posts</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {posts.map(post => (
            <li
              key={post.id}
              // Beim Klick wird der ausgewählte Post im State gespeichert.
              onClick={() => setSelectedPostId(post.id)}
              style={{
                padding: '10px',
                cursor: 'pointer',
                backgroundColor: selectedPostId === post.id ? '#e0e0e0' : 'transparent',
                borderRadius: '4px',
                marginBottom: '5px'
              }}
            >
              {post.title}
            </li>
          ))}
        </ul>
      </div>

      {/* Content */}
      <div style={{ flex: 2 }}>
        {selectedPost && (
          <>
            <h2>{selectedPost.title}</h2>
            <p>{selectedPost.content}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default Blog;
