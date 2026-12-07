import { useEffect, useState } from "react";
import UserCard from "../user/Users"

export default function UserCardList() {
  const [count, setCount] = useState(0)
  const [userLists, setUserLists] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
   const getUsers = async () => {
      try {
        setIsLoading(true)
        const users = await fetch("https://dummyjson.com/users")
        const data = await users.json()
        console.log(data)
        setUserLists(data.users)
      setIsLoading(false)
      } catch (error) {
        setIsLoading(false)
        console.log(error)        
      }
   }
   getUsers()

  }, [])
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div onClick={() => setCount(prev => prev + 1) } className="mb-6">
        <h1 className="text-3xl font-serif font-bold text-slate-900">Users</h1>
        <p className="mt-1 text-slate-600">Team member profiles</p>
      </div>
      {isLoading? 
       <p className="text-center text-4xl font-bold ">Loading...</p>
      :  (<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {userLists.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>)
      }
      
      
    </section>
  );
}
