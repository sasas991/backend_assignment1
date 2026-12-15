function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function usersPage(users) {
    if (users.length === 0) {
        return '<h1>No users yet</h1>';
    }

    let html = '<h1>Registered Users</h1><table border="1">';
    html += '<tr><th>Username</th><th>Email</th></tr>';

    users.forEach(user => {
        html += `<tr><td>${escapeHtml(user.username)}</td><td>${escapeHtml(user.email)}</td></tr>`;
    });

    html += '</table>';

    return html;
}

module.exports = {
    usersPage
};
