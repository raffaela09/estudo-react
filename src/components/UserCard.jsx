import './UserCard.css'


function UserCard({user}){
    return (
        <div className=''>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <p>{user.age}</p>
        </div>
    )
}

export default UserCard