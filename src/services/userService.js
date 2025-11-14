const users = {
    admin: '123',
    user: 'user'
};

export function validateUser(username, password) {
    return users[username] && users[username] === password;
}
