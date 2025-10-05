fetch('https://jsonplaceholder.typicode.com/posts')
.then(response => response.json())
.then(posts => {
    const tbody = document.querySelector('#postsTable tbody');
    posts.forEach(post => {
        tbody.innerHTML += `
        <tr>
            <td>${post.id}</td>
            <td>${post.userId}</td>
            <td>${post.title}</td>
            <td>${post.body}</td>
        </tr>
        `;
    });
});