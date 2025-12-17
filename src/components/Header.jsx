import { NavLink } from "react-router";

export default function Header() {
  return (
    <div className="p-2 flex justify-between px-5 items-center">

      <h1 className="font-bold text-green-800">Post-App</h1>
      <NavLink to={"add-post"} className="font-bold underline">Create Post</NavLink>
    </div>
  )
}
