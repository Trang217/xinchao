import { isAdmin } from "@/lib/auth"

export default async function AddButtonFromAdmin({title}: {title:string}) {
    const admin = await isAdmin();
    if(!admin) return null;
  return (
    <button type="button" className="button categoryButton mt-5">
      {title}
    </button>
  )
}
