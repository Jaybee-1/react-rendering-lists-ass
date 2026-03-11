interface user{
    id: number,
    name: string,
    email: string,

}
function UserList() {
    const users: user[] =[
        {id: 1, name: "Virtue Kas", email: "virtuek@me.com"},
        {id: 2, name: "Dennis Stephen", email: "denniss@me.com"},
        {id: 3, name: "Miracle Cook", email: "cookmi@me.com"},
    ]

  return (
    <div>
    <h4>Users List</h4>
    <table style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse'}}>
        <thead>
            <tr style={{borderBottom: '2px solid #ccc'}}>
                <th style={{padding: '10px'}}>ID</th>
                <th style={{padding: '10px'}}>Name</th>
                <th style={{padding: '10px'}}>Email</th>
            </tr>
        </thead>
        <tbody>
            {users.map((user) =>(
            <tr key={user.id} style={{borderBottom: '1px solid #eee'}}>
            <td style={{ padding: '10px'}}>{user.id}</td>
            <td style= {{padding: '10px', fontWeight: 'bold'}}>{user.name}</td>
            <td style={{padding: '10px', color: '#555'}}>{user.email}</td>
            </tr>
   ))}
    </tbody>
    </table>
    </div>
  )
}

export default UserList